import { useQuery } from "@tanstack/react-query";
import { Queries } from "../queries";
import { useNetwork } from "./network";
import { fetchAppVersionsConfig } from "../api/fetchAppVersionsConfig";
import { SESSION_STARTED_AT } from "../sessionStart";

export function useAppVersionsConfig() {
    const { isTestnet } = useNetwork();

    return useQuery({
        queryKey: Queries.AppVersionsConfig(isTestnet ? 'testnet' : 'mainnet'),
        queryFn: async () => fetchAppVersionsConfig(isTestnet),
        // The persisted copy never blocks (see forceUpdateState), so until this session has its own
        // response staleTime must not postpone the request: a quick relaunch would skip the gate
        refetchOnMount: (query) => query.state.dataUpdatedAt <= SESSION_STARTED_AT ? 'always' : true,
        refetchOnWindowFocus: true,
        // Short staleTime: the hard update gate blocks the whole app based on this config,
        // so a launch must confirm it against the server instead of trusting the persisted
        // copy — a lifted `minimal` has to reach the user on the next launch. Not zero, so
        // remounting the version banner while navigating doesn't refetch on every screen
        staleTime: 1000 * 30,
        // Keep polling too, so a config change reaches a running app without a restart
        refetchInterval: 1000 * 60 * 2,
    })
}