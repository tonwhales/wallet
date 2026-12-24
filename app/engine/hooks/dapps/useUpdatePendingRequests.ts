import { useRecoilCallback } from "recoil";
import { pendingRequestsState } from "../../state/tonconnect";
import { PendingTonconnectRequest } from '../../tonconnect/types';

/**
 * Updates the pending requests of the given account, whichever account is selected now.
 */
export function useUpdatePendingRequests() {
    return useRecoilCallback(({ set }) => (
        account: string,
        updater: (prev: PendingTonconnectRequest[]) => PendingTonconnectRequest[]
    ) => {
        set(pendingRequestsState, (state) => {
            const prev = state[account] ?? [];
            const next = updater(prev);
            return next === prev ? state : { ...state, [account]: next };
        });
    }, []);
}

/**
 * Removes one request: other requests, sessions and accounts stay as they are.
 */
export function useRemovePendingRequest() {
    const update = useUpdatePendingRequests();

    return (account: string, request: { from: string, id: string }) => {
        const matches = (item: PendingTonconnectRequest) => item.from === request.from && item.id === request.id;
        update(account, (prev) => prev.some(matches) ? prev.filter((item) => !matches(item)) : prev);
    };
}
