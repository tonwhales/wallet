import { getOrderState, shouldRefreshOrder } from "../../utils/orders";
import { replaceEqualDeep, useQuery } from "@tanstack/react-query";
import { Queries } from "../../queries";
import { useCurrentAddress } from "../appstate";
import { 
    fetchChangellyUserTransactions,
    ChangellyTransactionStatus,
    ChangellyTransactionModel
} from "../../api/changelly/fetchChangellyUserTransactions";
import { useChangellyEvents } from "./useChangellyEvents";

interface UseChangellyTransactionsParams {
    limit?: number;
    offset?: number;
    status?: ChangellyTransactionStatus;
}

export function useChangellyTransactions(params?: UseChangellyTransactionsParams) {
    const { tonAddressString, solanaAddress } = useCurrentAddress();
    const { removeObsoleteEvents } = useChangellyEvents()
    
    const wallet = { ton: tonAddressString!, solana: solanaAddress };

    return useQuery<ChangellyTransactionModel[]>({
        queryKey: Queries.Changelly(tonAddressString!).Transactions(),
        queryFn: async () => {            
            const result = await fetchChangellyUserTransactions({
                wallet,
                ...params
            });
            
            if (!result) {
                throw new Error('Failed to fetch transactions');
            }
            
            if (!result.ok) {
                throw new Error(result.message || result.error);
            }
            
            // Remove all entries from useChangellyEvents if their transactionId is not present in result.data
            const validTransactionIds = result.data.map(transaction => transaction.id);
            removeObsoleteEvents(validTransactionIds);
            
            return result.data;
        },
        // A stale poll must not reopen payment on hold or undo a final status.
        structuralSharing: (previous, incoming) => {
            if (!previous) return incoming;
            const byId = new Map(previous.map(item => [item.id, item]));
            return replaceEqualDeep(previous, incoming.map(item => {
                const known = byId.get(item.id);
                if (known?.status === 'hold' && getOrderState(item.status).isInitial) return known;
                return known && !shouldRefreshOrder(known.status) && shouldRefreshOrder(item.status) ? known : item;
            }));
        },
        enabled: !!tonAddressString,
        refetchOnWindowFocus: true,
        refetchOnMount: true,
        staleTime: 0,
        cacheTime: 0,
        refetchInterval: (data) => {
            return data && data.length > 0 ? 5000 : false;
        },
    });
}