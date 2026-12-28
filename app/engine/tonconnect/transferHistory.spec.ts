const mockValues = new Map<string, string>();
jest.mock('../../storage/storage', () => ({
    storagePersistence: {
        getString: (key: string) => mockValues.get(key),
        set: (key: string, value: string) => mockValues.set(key, value)
    }
}));
import { remoteTransfer } from './transferHistory';

beforeEach(() => mockValues.clear());

it('recognizes a prior dispatch after module reload and isolates connections', () => {
    const args = ['wallet-a', 'client-a', 'session-a', 'id-a'] as const;
    expect(remoteTransfer(...args).claim()).toBe('new');
    jest.isolateModules(() => {
        const { remoteTransfer: reload } = require('./transferHistory') as typeof import('./transferHistory');
        expect(reload(...args).claim()).toBe('handled');
        for (const index of [0, 1, 2, 3]) {
            const other = args.map((item, i) => i === index ? item + '-other' : item);
            expect(reload(other[0], other[1], other[2], other[3]).status()).toBe('new');
        }
    });
    for (const value of args) {
        expect(JSON.stringify([...mockValues])).not.toContain(value);
    }
});

it('bounds history per session and keeps the most recent entries', () => {
    const request = (n: number) => remoteTransfer('wallet', 'client', 'session', String(n));
    for (let i = 0; i <= 256; i++) expect(request(i).claim()).toBe('new');
    expect(mockValues.size).toBe(1);
    expect(request(0).status()).toBe('new');
    expect(request(1).status()).toBe('handled');
    expect(request(256).status()).toBe('handled');
});

it.each(['{', '{}', '["invalid"]'])('does not overwrite damaged history (%s)', value => {
    const request = remoteTransfer('wallet', 'client', 'session', 'id');
    request.claim();
    const [key] = mockValues.keys();
    mockValues.set(key, value);
    expect(request.claim()).toBe('unavailable');
    expect(mockValues.get(key)).toBe(value);
});
