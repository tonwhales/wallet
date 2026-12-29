import { PublicKey, type Connection } from '@solana/web3.js';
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
const prefix = 'solana.payments.v1.';
export const journalKey = (owner: string, testnet: boolean) => prefix + (testnet ? 'dev.' : 'main.') + owner;

export class PaymentJournal {
    readonly key: string;
    constructor(private store: Store, owner: string, readonly testnet: boolean) {
        this.key = journalKey(owner, testnet);
    }

    private records() {
        const raw = z.array(z.unknown()).parse(JSON.parse(this.store.getString(this.key) ?? '[]'));
        const valid: Payment[] = [];
        const damaged: unknown[] = [];
        for (const row of raw) {
            const parsed = paymentSchema.safeParse(row);
            if (parsed.success) valid.push(parsed.data);
            else damaged.push(row);
        }
        return { valid, damaged };
    }

    // A full wipe includes previously removed accounts and both networks.
    static pendingForWipe(store: Store & { getAllKeys(): string[] }) {
        const pending: { journal: PaymentJournal, signature?: string }[] = [];
        for (const key of store.getAllKeys()) {
            if (!key.startsWith(prefix)) continue;
            const testnet = key.startsWith(journalKey('', true));
            const journal = new PaymentJournal(store, key.slice(journalKey('', testnet).length), testnet);
            try {
                const { valid, damaged } = journal.records();
                if (damaged.length) pending.push({ journal });
                for (const payment of valid) {
                    if (payment.state === 'checking') pending.push({ journal, signature: payment.signature });
                }
            } catch {
                // Corrupt local data cannot establish that it is safe to wipe.
                pending.push({ journal });
            }
        }
        return pending;
    }

    read() {
        return this.records().valid;
    }

    private write(items: Payment[]) {
        // Preserve damaged rows, including their intent locks, across unrelated updates.
        const value = JSON.stringify([...items, ...this.records().damaged]);
        this.store.set(this.key, value);
        if (this.store.getString(this.key) !== value) throw Error('Cannot persist Solana payment');
    }

    check(intent: string, legacy: string[] = []) {
        const matches = (value: string) => value === intent || legacy.includes(value);
        const { valid, damaged } = this.records();
        for (const row of damaged) {
            const key = z.object({ intent: z.string().min(1) }).safeParse(row);
            if (!key.success || matches(key.data.intent)) throw Error('Cannot verify previous payment');
        }
        const previous = valid.find(p => matches(p.intent) && p.state === 'checking');
        if (previous) throw new UncertainPayment(previous, this.testnet);
    }

    resolve(signature: string, state: 'sent' | 'failed' | 'remove') {
        const items = this.read();
        if (!items.some(p => p.signature === signature && (state === 'remove' || p.state === 'checking'))) return;
        this.write(state === 'remove' ? items.filter(p => p.signature !== signature)
            : items.map(p => p.signature === signature ? { ...p, state } : p));
    }

    async dispatch(payment: Payment, broadcast: () => Promise<string>, legacy: string[] = []) {
        this.check(payment.intent, legacy);
        const sameSignature = this.read().find(item => item.signature === payment.signature);
        if (sameSignature?.state === 'checking') throw new UncertainPayment(sameSignature, this.testnet);
        this.write([paymentSchema.parse(payment), ...this.read().filter(p => p.signature !== payment.signature)]);
        try {
            const result = await broadcast();
            if (result !== payment.signature) throw Error('Mismatched RPC signature');
            return result;
        } catch (error) {
            if (error instanceof PreflightRejected) {
                // The same signed bytes may have landed earlier. Keep that receipt.
                if (sameSignature) this.write(this.read().map(p => p.signature === payment.signature ? sameSignature : p));
                else this.resolve(payment.signature, 'remove');
                throw error.reason;
            }
            // A transport error cannot prove that the validator rejected the signed bytes.
            throw new UncertainPayment(payment, this.testnet);
        }
    }
}

export type StatusClient = Pick<Connection, 'getSignatureStatuses' | 'getEpochInfo' | 'getFirstAvailableBlock' | 'getSignaturesForAddress'>;

async function status(client: StatusClient, payment: Payment): Promise<Payment['state'] | 'absent'> {
    const { value } = await client.getSignatureStatuses([payment.signature], { searchTransactionHistory: true });
    if (value[0] === null) return 'absent';
    if (value[0]?.confirmationStatus !== 'finalized') return 'checking';
    return value[0].err === null ? 'sent' : 'failed';
}

const historyPages = [100, 1000, 1000, 1000];

// Expiration prevents new inclusion. Check history again after expiry to catch earlier landing.
async function statusAfterExpiry(client: StatusClient, owner: string, payment: Payment): Promise<Payment['state'] | 'absent'> {
    const { absoluteSlot, blockHeight = 0 } = await client.getEpochInfo('finalized');
    const age = blockHeight - payment.lastValidBlockHeight;
    if (age <= 0) return 'checking';
    // Slots and block heights differ by all slots skipped since genesis. Counting back from
    // the current slot at twice the block distance stays before the payment was signed.
    const signedAfter = Math.max(0, absoluteSlot - 2 * (age + 400));
    if (await client.getFirstAvailableBlock() > signedAfter) return 'checking';
    const landed = await status(client, payment);
    if (landed !== 'absent') return landed;
    // Agave reports a failed archive lookup by signature as an unknown signature, but returns
    // an error for a failed lookup by address. Only the second one can prove absence.
    const address = new PublicKey(owner);
    // Another server behind the same URL may lag. Its finalized history must reach past expiry too.
    let minContextSlot = absoluteSlot - age + 1;
    let before: string | undefined;
    for (const limit of historyPages) {
        const page = await client.getSignaturesForAddress(address, { limit, before, minContextSlot }, 'finalized');
        const found = page.find(tx => tx.signature === payment.signature);
        if (found) return found.err === null ? 'sent' : 'failed';
        if (page.length < limit || page[page.length - 1].slot < signedAfter) return 'absent';
        const last = page[page.length - 1];
        before = last.signature;
        minContextSlot = Math.max(minContextSlot, last.slot);
    }
    return 'checking';
}

export async function resolvePayment(owner: string, payment: Payment, primary: StatusClient, fallback: StatusClient): Promise<Payment['state']> {
    let result;
    try {
        result = await status(primary, payment);
    } catch {
        const secondary = await status(fallback, payment);
        return secondary === 'absent' ? 'checking' : secondary;
    }
    if (result !== 'absent') return result;
    // A durable nonce transaction never expires.
    if (payment.lastValidBlockHeight <= 0) return 'checking';
    const answers = await Promise.allSettled([primary, fallback].map(client => statusAfterExpiry(client, owner, payment)));
    const results = answers.map(answer => answer.status === 'fulfilled' ? answer.value : 'checking');
    if (results.every(r => r === 'absent')) return 'failed';
    return results.find(r => r === 'sent' || r === 'failed') as 'sent' | 'failed' | undefined ?? 'checking';
}
