import { VersionedTransaction } from '@solana/web3.js';
import bs58 from 'bs58';
import { z } from 'zod';
import { resolveWhalesConnectEndpoint } from '../../resolveWhalesConnectEndpoint';

const refusal = z.enum([
    'PAYMENT_OPEN',
    'STALE_CONFIRMATION',
    'BLOCKHASH_EXPIRED',
    'DURABLE_NONCE_UNSUPPORTED',
    'INVALID_TRANSACTION',
    'INVALID_PREPARATION',
    'RATE_LIMITED',
    'PAYMENTS_PAUSED',
    'SERVICE_UNAVAILABLE'
]);
export type RefusalCode = z.infer<typeof refusal>;
const integer = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
const base58 = (bytes: number) =>
    z
        .string()
        .min(bytes)
        .max(bytes === 32 ? 44 : 88)
        .refine((value) => bs58.decode(value).length === bytes);
const signature = base58(64);
const preparation = z.object({
    blockhash: base58(32),
    lastValidBlockHeight: integer,
    validForMs: integer.positive(),
    preparation: z.string().min(1).max(1024)
});
export type PrepareAnswer = z.infer<typeof preparation>;
const states = z.enum(['checking', 'landed', 'failed', 'rejected', 'expired']);
const state = z
    .string()
    .min(1)
    .transform((value) => {
        const result = states.safeParse(value);
        return result.success ? result.data : ('checking' as const);
    });
const receipt = z.object({
    signature,
    state,
    broadcast: z.boolean(),
    reason: z.enum(['INSUFFICIENT_FUNDS', 'PROGRAM_ERROR', 'OTHER']).optional(),
    slot: integer.optional(),
    createdAt: integer,
    updatedAt: integer
});
export type Receipt = z.infer<typeof receipt>;
const synthetic = z.object({
    signature,
    state: z.union([z.enum(['unknown', 'not_submitted']), state.pipe(z.literal('checking'))])
});
export type Status = Receipt | z.infer<typeof synthetic>;
export class PaymentRefused extends Error {
    constructor(readonly code: RefusalCode, readonly receipt?: Receipt) {
        super(code);
    }
}
export class PaymentUnreachable extends Error {}
const denied = z.object({ ok: z.literal(false), code: refusal, receipt: receipt.optional() });

type Route = 'prepare' | 'submit' | 'statuses';
const deadlines = { prepare: 8000, submit: 10000, statuses: 5000 };
async function request<T>(
    testnet: boolean,
    route: Route,
    body: unknown,
    parse: (value: any) => T,
    signal?: AbortSignal
): Promise<T> {
    if (signal?.aborted) throw new PaymentUnreachable();
    const controller = new AbortController();
    let cancel!: () => void;
    const interrupted = new Promise<never>((_, reject) => {
        cancel = () => {
            controller.abort();
            reject(new PaymentUnreachable());
        };
    });
    const timer = setTimeout(cancel, deadlines[route]);
    signal?.addEventListener('abort', cancel);
    try {
        const send = async () => {
            const endpoint = resolveWhalesConnectEndpoint().replace(/\/$/, '');
            const response = await fetch(`${endpoint}/solana/payments/v1/${testnet ? 'devnet' : 'mainnet'}/${route}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
                signal: controller.signal,
                redirect: 'error'
            });
            if (response.status !== 200) throw new PaymentUnreachable();
            return response.json();
        };
        const data = await Promise.race([send(), interrupted]).catch(() => {
            throw new PaymentUnreachable();
        });
        if (data?.ok === false) {
            const { code, receipt } = denied.parse(data);
            throw new PaymentRefused(code, receipt);
        }
        if (data?.ok !== true) throw new PaymentUnreachable();
        return parse(data);
    } catch (error) {
        if (error instanceof PaymentRefused) throw error;
        throw new PaymentUnreachable();
    } finally {
        clearTimeout(timer);
        signal?.removeEventListener('abort', cancel);
    }
}
export function preparePayment(
    testnet: boolean,
    input: { owner: string; transaction: string; refreshOf?: string },
    signal: AbortSignal
): Promise<PrepareAnswer> {
    return request(testnet, 'prepare', input, (value) => preparation.parse(value), signal);
}
export async function submitPayment(
    testnet: boolean,
    input: { owner: string; transaction: string; preparation: string }
): Promise<Receipt> {
    let expected: string;
    try {
        expected = bs58.encode(
            VersionedTransaction.deserialize(Buffer.from(input.transaction, 'base64')).signatures[0]
        );
    } catch {
        throw new PaymentUnreachable();
    }
    return request(testnet, 'submit', input, (value) => {
        const result = receipt.parse(value.receipt);
        if (result.signature !== expected) throw new PaymentUnreachable();
        return result;
    });
}
export function paymentStatuses(
    testnet: boolean,
    items: { signature: string; preparation: string }[]
): Promise<Status[]> {
    return request(testnet, 'statuses', { items }, (value) => {
        if (!Array.isArray(value.statuses) || value.statuses.length !== items.length) throw new PaymentUnreachable();
        return items.map(({ signature }, i) => {
            const entry = value.statuses[i];
            if (entry?.signature !== signature) throw new PaymentUnreachable();
            if (
                'createdAt' in entry ||
                'updatedAt' in entry ||
                'broadcast' in entry ||
                'slot' in entry ||
                'reason' in entry
            )
                return receipt.parse(entry);
            return synthetic.parse(entry);
        });
    });
}
