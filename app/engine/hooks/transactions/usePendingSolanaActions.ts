import { useClearIndexedReceipts, useSolanaReceipts } from './useSolanaReceipts';
import { useCallback, useEffect, useRef } from "react";
import { useNetwork, usePendingSolanaTransactions, useSolanaTokenTransactions, useSolanaTransactions } from "..";
import { PendingTransactionStatus } from "../../state/pending";
import { usePendingTransactionEffects } from "./usePendingTransactionEffects";

export function usePendingSolanaActions(address: string, mint?: string) {
    const { isTestnet } = useNetwork();
    const [original, setPending] = usePendingSolanaTransactions(address, isTestnet);
    const pending = useSolanaReceipts(address, isTestnet, original);
    const shouldTransactionsBeFetched = pending.length > 0;
    const txsQuery = useSolanaTransactions(address, shouldTransactionsBeFetched);
    const tokenTxsQuery = useSolanaTokenTransactions(address, mint, shouldTransactionsBeFetched);
    const txs = txsQuery.data;
    const latest32Txs = txs?.slice(0, 32) ?? [];
    const tokenLatest32Txs = tokenTxsQuery.data?.slice(0, 32) ?? [];

    const setPendingRef = useRef(setPending);

    useEffect(() => {
        setPendingRef.current = setPending;
    }, [setPending]);

    const remove = useCallback((ids: string[]) => {
        if (ids.length === 0) {
            return;
        }
        setPendingRef.current((prev) => {
            return prev.filter((tx) => !ids.includes(tx.id));
        });
    }, []);

    usePendingTransactionEffects({
        pendingTransactions: pending,
        txsQuery,
        removePending: remove,
    });

    const setStatus = (id: string, status: PendingTransactionStatus) => {
        setPendingRef.current((prev) => {
            return prev.map((tx) => {
                if (tx.id === id) {
                    return { ...tx, status };
                }
                return tx;
            });
        });
    };

    const onRefresh = useCallback(() => {
        txsQuery.refresh();
        if (mint && tokenTxsQuery) {
            tokenTxsQuery.refresh();
        }
    }, [txsQuery, tokenTxsQuery, mint]);

    const markAsTimedOut = useCallback((id: string) => {
        setStatus(id, PendingTransactionStatus.TimedOut);
        onRefresh();
    }, [onRefresh]);

    const markAsSent = useCallback((id: string) => {
        setStatus(id, PendingTransactionStatus.Sent);
        onRefresh();
    }, [onRefresh]);

    const indexed = [...latest32Txs, ...tokenLatest32Txs];
    useClearIndexedReceipts(address, isTestnet, pending, indexed.map(tx => tx.signature));
    useEffect(() => {
        for (const tx of original) {
            if (tx.status !== PendingTransactionStatus.Pending) continue;
            const match = indexed.find(item => item.signature === tx.id);
            if (match) remove([tx.id]);
        }
    }, [original, indexed, remove]);

    return { state: pending, remove, markAsTimedOut, markAsSent, txsQuery };
}