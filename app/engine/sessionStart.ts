import type { Query } from '@tanstack/react-query';

// When this process started. Survives an in-app reboot (see RebootContext), not a restart
export const SESSION_STARTED_AT = Date.now();

// react-query takes data dated in the future for fresh, so after the device clock is moved back
// it would not refetch on mount or focus until the clock catches up
export function refetchStaleOrPostdated(query: Query<any, any, any, any>): boolean | 'always' {
    return query.state.dataUpdatedAt > Date.now() ? 'always' : true;
}
