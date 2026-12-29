import { FLAG_DEFAULTS, FLAGS_CLOCK_TOLERANCE_MS, FLAGS_MAX_AGE_MS, FlagKey, FlagValueOf } from './flagRegistry';

export type FlagsSnapshot = {
    flags: Record<string, boolean | string>;
    updatedAt: number;
};

export function resolveFlagValue<K extends FlagKey>(
    key: K,
    snapshot: FlagsSnapshot | null | undefined,
    now: number
): FlagValueOf<K> {
    const fallback = FLAG_DEFAULTS[key] as FlagValueOf<K>;

    if (!snapshot || msUntilFlagsExpire(snapshot.updatedAt, now) <= 0) {
        return fallback;
    }

    const value = snapshot.flags[key];

    return typeof value === typeof fallback ? (value as FlagValueOf<K>) : fallback;
}

// The server picks how often to poll, but a value is only trusted for FLAGS_MAX_AGE_MS. Polling
// more rarely than that would drop flags to their defaults while the server is perfectly healthy
export function flagsRefetchInterval(ttlSeconds: number): number {
    return Math.min(ttlSeconds * 1000, FLAGS_MAX_AGE_MS / 2);
}

export function msUntilFlagsExpire(updatedAt: number, now: number): number {
    // The clock was moved back since: the real age is unknown, so the snapshot is not trusted
    if (updatedAt - now > FLAGS_CLOCK_TOLERANCE_MS) {
        return 0;
    }
    return updatedAt + FLAGS_MAX_AGE_MS - now + 1;
}
