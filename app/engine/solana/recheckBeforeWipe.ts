import type { Connection } from '@solana/web3.js';
import type { PaymentJournal } from './paymentJournal';

export type PendingWipe = ReturnType<typeof PaymentJournal.pendingForWipe>;

// Only positive, finalized evidence can remove a warning here. Leave absence and
// expiry decisions to the normal receipt resolver. Never write after timeout.
export async function recheckBeforeWipe(pending: PendingWipe, client: (testnet: boolean) => Pick<Connection, 'getSignatureStatuses'>) {
    let expired = false;
    let timer: ReturnType<typeof setTimeout>;
    const timeout = new Promise<void>(resolve => {
        timer = setTimeout(() => { expired = true; resolve(); }, 3000);
    });
    const checks = [false, true].map(async testnet => {
        const batch = pending.filter(p => p.journal.testnet === testnet && p.signature).slice(0, 256);
        if (!batch.length) return;
        try {
            const { value } = await client(testnet).getSignatureStatuses(batch.map(p => p.signature!), {
                searchTransactionHistory: true
            });
            if (expired || value.length !== batch.length) return;
            batch.forEach(({ journal, signature }, index) => {
                const status = value[index];
                if (status?.confirmationStatus === 'finalized') {
                    journal.resolve(signature!, status.err === null ? 'sent' : 'failed');
                }
            });
        } catch {
            // Offline or unavailable history must still allow explicit erasure.
        }
    });
    await Promise.race([Promise.all(checks), timeout]);
    clearTimeout(timer!);
}
