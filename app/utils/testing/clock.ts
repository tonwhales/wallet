// @types/jest predates these jest 29 calls
const timers = jest as any;

export function startClock(now: number) {
    timers.useFakeTimers({ now });
}

export async function advanceClock(ms: number) {
    await timers.advanceTimersByTimeAsync(ms);
}
