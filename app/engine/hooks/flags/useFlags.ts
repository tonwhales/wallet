import * as Application from 'expo-application';
import { useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { Queries } from '../../queries';
import { whalesConnectEndpoint } from '../../clients';
import { useNetwork } from '../network';
import { useSelectedAccount } from '../appstate';
import { useSolanaSelectedAccount } from '../solana/useSolanaSelectedAccount';
import { fetchFlags } from '../../api/fetchFlags';
import { refetchStaleOrPostdated } from '../../sessionStart';
import { FlagsSnapshot, flagsRefetchInterval, msUntilFlagsExpire } from '../../flags/resolveFlagValue';

const DEFAULT_TTL_SECONDS = 60;
const STALE_TIME_MS = 30 * 1000;

export function useFlagsSnapshot(): FlagsSnapshot | null {
    const { isTestnet } = useNetwork();
    const account = useSelectedAccount();
    const solanaAddress = useSolanaSelectedAccount();
    const network = isTestnet ? 'testnet' : 'mainnet';
    const appVersion = Application.nativeApplicationVersion ?? '';
    const tonAddress = account?.address.toRawString();
    const addresses = [tonAddress, solanaAddress].filter((address): address is string => !!address);
    // Date of the last snapshot whose timer ran out. The timer measures real time, so it is final:
    // moving the clock back does not make the snapshot trusted again
    const [expiredAt, setExpiredAt] = useState<number | null>(null);

    const query = useQuery({
        queryKey: Queries.Flags(network, addresses, appVersion, whalesConnectEndpoint),
        queryFn: () => fetchFlags({
            network,
            addresses,
            appVersion: appVersion || undefined,
            platform: Platform.OS === 'ios' || Platform.OS === 'android' ? Platform.OS : 'web'
        }),
        enabled: addresses.length > 0,
        refetchOnMount: refetchStaleOrPostdated,
        refetchOnWindowFocus: refetchStaleOrPostdated,
        staleTime: STALE_TIME_MS,
        refetchInterval: (data) => flagsRefetchInterval(data?.ttl ?? DEFAULT_TTL_SECONDS)
    });

    const { data, dataUpdatedAt } = query;

    useEffect(() => {
        if (!data) {
            return;
        }
        const left = msUntilFlagsExpire(dataUpdatedAt, Date.now());
        if (left <= 0) {
            return;
        }
        const timer = setTimeout(() => setExpiredAt(dataUpdatedAt), left);
        return () => clearTimeout(timer);
    }, [data, dataUpdatedAt]);

    return useMemo(() => {
        if (!data || expiredAt === dataUpdatedAt || msUntilFlagsExpire(dataUpdatedAt, Date.now()) <= 0) {
            return null;
        }
        return { flags: data.flags, updatedAt: dataUpdatedAt };
    }, [data, dataUpdatedAt, expiredAt]);
}
