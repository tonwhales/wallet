import React, { act } from 'react';
import { render } from '../../../utils/testing/renderer';
import { PaymentJournal } from '../../solana/paymentJournal';
import { useSolanaReceipts, useClearIndexedReceipts } from './useSolanaReceipts';

const mockListeners = new Set<(key: string) => void>();
const mockData = new Map<string, string>();
const mockStorage = {
    getString: (key: string) => mockData.get(key),
    set: (key: string, value: string) => {
        mockData.set(key, value);
        mockListeners.forEach(listener => listener(key));
    },
    addOnValueChangedListener: (listener: (key: string) => void) => {
        mockListeners.add(listener);
        return { remove: () => mockListeners.delete(listener) };
    }
};
let mockPoll: () => Promise<void>;
let mockInterval: () => number;
const mockStatuses = jest.fn();
jest.mock('../../../storage/storage', () => ({ get storage() { return mockStorage; } }));
jest.mock('../../state/pending', () => ({ PendingTransactionStatus: { Pending: 'pending' } }));
jest.mock('../solana/useSolanaClient', () => ({
    useSolanaClients: () => ({ isTestnet: true, client: { getSignatureStatuses: mockStatuses } })
}));
jest.mock('@tanstack/react-query', () => ({
    useQuery: (opts: any) => { if (opts.enabled) { mockPoll = opts.queryFn; mockInterval = opts.refetchInterval; } }
}));

it('keeps restored payments until exact history match and a definitive status', async () => {
    const journal = new PaymentJournal(mockStorage, 'A', true);
    const record = { intent: 'rent', signature: 'first', time: 20, lastValidBlockHeight: 55, blockhash: 'recent', state: 'checking' as const };
    let history = ['newer'];
    let rows: ReturnType<typeof useSolanaReceipts> = [];
    function Probe() {
        rows = useSolanaReceipts('A', true, []);
        useClearIndexedReceipts('A', true, rows, history);
        return null;
    }
    const first = await render(<Probe />);
    await act(async () => {
        await expect(journal.dispatch(record, async () => { throw Error('lost'); })).rejects.toThrow();
    });
    expect(rows[0].receipt?.state).toBe('checking');
    await first.unmount();
    expect(mockListeners.size).toBe(0);
    const reopened = await render(<Probe />);
    expect(rows[0].id).toBe('first');
    mockStatuses.mockResolvedValueOnce({ value: [{ err: null, confirmationStatus: 'processed' }] });
    await act(async () => { await mockPoll(); });
    expect(journal.read()[0].state).toBe('checking');
    mockStatuses.mockResolvedValueOnce({ value: [{ err: { InstructionError: [] }, confirmationStatus: 'finalized' }] });
    await act(async () => { await mockPoll(); });
    expect(rows[0].receipt?.state).toBe('failed');
    history = ['first'];
    await reopened.unmount();
    const indexed = await render(<Probe />);
    expect(journal.read()).toEqual([]);
    await indexed.unmount();
});

it('polls old unresolved payments less often', async () => {
    const journal = new PaymentJournal(mockStorage, 'B', true);
    const now = Math.floor(Date.now() / 1000);
    const lose = (signature: string, time: number) => act(async () => {
        await expect(journal.dispatch({ intent: signature, signature, time, lastValidBlockHeight: 55, blockhash: 'recent', state: 'checking' },
            async () => { throw Error('lost'); })).rejects.toThrow();
    });
    function Probe() {
        useSolanaReceipts('B', true, []);
        return null;
    }
    const screen = await render(<Probe />);
    await lose('old', now - 3600);
    expect(mockInterval()).toBe(60000);
    await lose('recent', now);
    expect(mockInterval()).toBe(6000);
    await screen.unmount();
});
