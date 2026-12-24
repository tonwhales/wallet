import { useCallback, useSyncExternalStore } from "react";
import { notifyManager, useQuery, useQueryClient } from "@tanstack/react-query";
import { Queries } from "../queries";
import { useNetwork } from "./network";
import { fetchAppVersionsConfig } from "../api/fetchAppVersionsConfig";
import { refetchStaleOrPostdated } from "../sessionStart";

// Whether the config was received from the server in this session rather than restored from disk.
// Counts responses instead of comparing dates: the device clock can be corrected at any moment
export function useAppVersionsConfirmed(): boolean {
    const { isTestnet } = useNetwork();
    const queryClient = useQueryClient();
    const queryKey = Queries.AppVersionsConfig(isTestnet ? 'testnet' : 'mainnet');

    return useSyncExternalStore(
        useCallback((onChange) => queryClient.getQueryCache().subscribe(notifyManager.batchCalls(onChange)), [queryClient]),
        () => (queryClient.getQueryState(queryKey)?.dataUpdateCount ?? 0) > 0
    );
}

export function useAppVersionsConfig() {
    const { isTestnet } = useNetwork();
    const isConfirmed = useAppVersionsConfirmed();

    return useQuery({
        queryKey: Queries.AppVersionsConfig(isTestnet ? 'testnet' : 'mainnet'),
        queryFn: async () => fetchAppVersionsConfig(isTestnet),
        refetchOnMount: refetchStaleOrPostdated,
        refetchOnWindowFocus: refetchStaleOrPostdated,
        // Short staleTime: the hard update gate blocks the whole app based on this config,
        // so a launch must confirm it against the server instead of trusting the persisted
        // copy — a lifted `minimal` has to reach the user on the next launch. Not zero, so
        // remounting the version banner while navigating doesn't refetch on every screen.
        // The persisted copy never blocks (see forceUpdateState), so until this session has its own
        // response nothing may postpone the request: a quick relaunch would skip the gate
        staleTime: isConfirmed ? 1000 * 30 : 0,
        // Keep polling too, so a config change reaches a running app without a restart
        refetchInterval: 1000 * 60 * 2,
    })
}