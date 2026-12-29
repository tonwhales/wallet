import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { useQuery } from '@tanstack/react-query';
import { storage } from '../../../storage/storage';
import { PaymentJournal, resolvePayment } from '../../solana/paymentJournal';
import { PendingSolanaTransaction, PendingTransactionStatus } from '../../state/pending';
import { useSolanaClients } from '../solana/useSolanaClient';

const recentAge = 10 * 60;

// Receipts live outside Recoil. Screen timers and ordinary pending-list cleanup
// must never clear the evidence of a possibly transmitted payment.
export function useSolanaReceipts(owner: string, testnet: boolean, pending: PendingSolanaTransaction[]) {
    const { client, publicClient, isTestnet } = useSolanaClients();
    const journal = useMemo(() => new PaymentJournal(storage, owner, testnet), [owner, testnet]);
    const subscribe = useMemo(() => (notify: () => void) => {
        const listener = storage.addOnValueChangedListener(key => {
            if (key === journal.key) notify();
        });
        return () => listener.remove();
    }, [journal]);
    const snapshot = useSyncExternalStore(subscribe, () => storage.getString(journal.key));
    const items = useMemo(() => {
        try {
            return journal.read();
        } catch {
            // Keep History usable. The dispatch path still fails closed on damaged storage.
            return [];
        }
    }, [journal, snapshot]);
    const checking = items.filter(p => p.state === 'checking');
    useQuery({
        queryKey: ['solana-receipts', journal.key, checking.map(p => p.signature)],
        enabled: !!owner && testnet === isTestnet && checking.length > 0,
        refetchInterval: () => checking.some(p => Date.now() / 1000 - p.time < recentAge) ? 6000 : 60000,
        refetchOnWindowFocus: true,
        cacheTime: 0,
        queryFn: async () => {
            await Promise.all(checking.map(async p => {
                try {
                    const state = await resolvePayment(owner, p, client, publicClient);
                    if (state !== 'checking') journal.resolve(p.signature, state);
                } catch {
                    // Inaccessible history is not proof of failure.
                }
            }));
            return null;
        }
    });
    return useMemo(() => {
        if (!items.length) return pending;
        const supplemental: PendingSolanaTransaction[] = [];
        for (const p of items) {
            if (p.state === 'checking' && pending.some(tx => tx.id === p.signature)) continue;
            supplemental.push({
                type: 'instructions', id: p.signature, time: p.time, instructions: [],
                lastBlockHash: { blockhash: p.blockhash, lastValidBlockHeight: p.lastValidBlockHeight },
                status: PendingTransactionStatus.Pending, receipt: p
            });
        }
        return supplemental.concat(pending.filter(tx => !supplemental.some(p => p.id === tx.id)));
    }, [items, pending]);
}

export function useClearIndexedReceipts(owner: string, testnet: boolean, pending: PendingSolanaTransaction[], ids: string[]) {
    useEffect(() => {
        for (const tx of pending) {
            if (tx.receipt && tx.receipt.state !== 'checking' && ids.includes(tx.id)) {
                new PaymentJournal(storage, owner, testnet).resolve(tx.id, 'remove');
            }
        }
    }, [owner, testnet, pending, ids]);
}
