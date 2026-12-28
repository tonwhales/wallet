import { getOrderState, shouldRefreshOrder } from './orders';

describe('Changelly order lifecycle', () => {
    for (const final of ['finished', 'failed'] as const) {
        it(`keeps refreshing through hold until ${final}`, () => {
            expect(getOrderState('hold')).toEqual({
                isInitial: false,
                isPending: true,
                isUnderReview: true,
                isSuccess: false,
                isFailure: false,
            });
            expect(shouldRefreshOrder('hold')).toBe(true);
            expect(shouldRefreshOrder(final)).toBe(false);
            expect(getOrderState(final)).toMatchObject({
                isUnderReview: false,
                isPending: false,
                isSuccess: final === 'finished',
                isFailure: final === 'failed',
            });
        });
    }

    for (const status of ['refunded', 'expired', 'overdue', 'resolved', 'failed'] as const) {
        it(`keeps ${status} terminal`, () => {
            expect(getOrderState(status)).toMatchObject({ isFailure: true, isPending: false });
            expect(shouldRefreshOrder(status)).toBe(false);
        });
    }

    for (const status of ['new', 'waiting', 'confirming', 'exchanging', 'sending'] as const) {
        it(`refreshes ${status} without showing review`, () => {
            expect(shouldRefreshOrder(status)).toBe(true);
            expect(getOrderState(status).isUnderReview).toBe(false);
        });
    }
});
