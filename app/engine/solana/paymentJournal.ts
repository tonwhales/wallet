import type { Connection } from '@solana/web3.js';
import { z } from 'zod';

const paymentSchema = z.object({
    intent: z.string().min(1),
    signature: z.string().min(1),
    time: z.number().int().nonnegative(),
    blockhash: z.string().min(1),
    lastValidBlockHeight: z.number().int().nonnegative(),
    mint: z.string().optional(),
    state: z.enum(['checking', 'failed', 'sent'])
});
export type Payment = z.infer<typeof paymentSchema>;

export class PreflightRejected extends Error {
    constructor(readonly reason: Error) { super('Rejected before submission'); }
}

export class UncertainPayment extends Error {
    constructor(readonly payment: Payment, readonly testnet: boolean) {
        super('Solana payment awaiting confirmation');
    }
}

type Store = { getString(key: string): string | undefined; set(key: string, value: string): void };
export const journalKey = (owner: string, testnet: boolean) => 'solana.payments.v1.' + (testnet ? 'dev.' : 'main.') + owner;

export class PaymentJournal {
    readonly key: string;
    constructor(private store: Store, owner: string, readonly testnet: boolean) {
        this.key = journalKey(owner, testnet);
    }

    read(): Payment[] {
        return paymentSchema.array().parse(JSON.parse(this.store.getString(this.key) ?? '[]'));
    }

    private write(items: Payment[]) {
        const value = JSON.stringify(items);
        this.store.set(this.key, value);
        if (this.store.getString(this.key) !== value) throw Error('Cannot persist Solana payment');
    }

    check(intent: string) {
        const previous = this.read().find(p => p.intent === intent && p.state === 'checking');
        if (previous) throw new UncertainPayment(previous, this.testnet);
    }

    resolve(signature: string, state: 'sent' | 'failed' | 'remove') {
        const items = this.read();
        if (!items.some(p => p.signature === signature && (state === 'remove' || p.state === 'checking'))) return;
        this.write(state === 'remove' ? items.filter(p => p.signature !== signature)
            : items.map(p => p.signature === signature ? { ...p, state } : p));
    }

    async dispatch(payment: Payment, broadcast: () => Promise<string>) {
        this.check(payment.intent);
        const sameSignature = this.read().find(item => item.signature === payment.signature);
        if (sameSignature?.state === 'checking') throw new UncertainPayment(sameSignature, this.testnet);
        this.write([paymentSchema.parse(payment), ...this.read().filter(p => p.signature !== payment.signature)]);
        try {
            const result = await broadcast();
            if (result !== payment.signature) throw Error('Mismatched RPC signature');
            return result;
        } catch (error) {
            if (error instanceof PreflightRejected) {
                this.resolve(payment.signature, 'remove');
                throw error.reason;
            }
            // A transport error cannot prove that the validator rejected the signed bytes.
            throw new UncertainPayment(payment, this.testnet);
        }
    }
}

type StatusClient = Pick<Connection, 'getSignatureStatuses' | 'getBlockHeight'>;

async function status(client: StatusClient, payment: Payment): Promise<Payment['state'] | 'absent'> {
    const { value } = await client.getSignatureStatuses([payment.signature], { searchTransactionHistory: true });
    if (value[0] === null) return 'absent';
    if (value[0]?.confirmationStatus !== 'finalized') return 'checking';
    return value[0].err === null ? 'sent' : 'failed';
}

// Expiration prevents new inclusion. Check history again after expiry to catch earlier landing.
export async function resolvePayment(payment: Payment, primary: StatusClient, fallback: StatusClient) {
    let result;
    try {
        result = await status(primary, payment);
    } catch {
        const secondary = await status(fallback, payment);
        return secondary === 'absent' ? 'checking' : secondary;
    }
    if (result !== 'absent') return result;
    // Pre-signed messages may have no known lifetime. A missing blockhash alone
    // cannot distinguish an expired transaction from an unfamiliar nonce.
    if (payment.lastValidBlockHeight <= 0) return 'checking';
    const expired = async (client: StatusClient) =>
        await client.getBlockHeight('finalized') > payment.lastValidBlockHeight;
    if (!await expired(primary) || !await expired(fallback)) return 'checking';
    const results = await Promise.all([status(primary, payment), status(fallback, payment)]);
    if (results.every(r => r === 'absent')) return 'failed';
    return results[0] === results[1] && results[0] !== 'absent' ? results[0] : 'checking';
}
