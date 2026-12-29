import '../../../utils/testing/reactNativeGlobals';
import { advanceClock, startClock } from '../../../utils/testing/clock';

const mockStored = new Map<string, string>();
const mockRequest = jest.fn();
const mockState = { isTestnet: false, account: 'A' as string | null };
const mockListeners = new Set<() => void>();
const mockUse = <T,>(read: () => T): T => {
    const { useSyncExternalStore } = require('react') as typeof import('react');
    return useSyncExternalStore((listener) => {
        mockListeners.add(listener);
        return () => mockListeners.delete(listener);
    }, read);
};

jest.mock('axios', () => ({ post: mockRequest }));
jest.mock('expo-application', () => ({ nativeApplicationVersion: '2.5.46' }));
jest.mock('react-native', () => ({ Platform: { OS: 'ios' } }));
jest.mock('@ton/ton', () => ({ TonClient4: class { } }));
jest.mock('../../../storage/storage', () => ({
    storageQuery: {
        set: (key: string, value: string) => mockStored.set(key, value),
        getString: (key: string) => mockStored.get(key),
        delete: (key: string) => mockStored.delete(key)
    }
}));
jest.mock('../../resolveWhalesConnectEndpoint', () => ({ resolveWhalesConnectEndpoint: () => 'https://connect.test' }));
jest.mock('../network', () => ({ useNetwork: () => ({ isTestnet: mockUse(() => mockState.isTestnet) }) }));
jest.mock('../appstate', () => ({
    useSelectedAccount: () => {
        const account = mockUse(() => mockState.account);
        return account ? { address: { toRawString: () => account } } : undefined;
    }
}));
jest.mock('../solana/useSolanaSelectedAccount', () => ({ useSolanaSelectedAccount: () => undefined }));

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const LATENCY = 300;
const START = new Date('2026-12-21T10:00:00Z').getTime();

const response = (ownExchangeSwap: unknown, ttl = 60) => ({ flags: { ownExchangeSwap }, rev: 'r', ttl });
const respond = (data: unknown) =>
    mockRequest.mockImplementation(() => new Promise((resolve) => setTimeout(() => resolve({ data }), LATENCY)));
const goOffline = () => mockRequest.mockImplementation(async () => { throw new Error('Network Error'); });

type Launched = Awaited<ReturnType<typeof launch>>;
let running: Launched | null = null;

// A cold start: every module is evaluated again, only the on-device storage survives
async function launch(consumers = 1) {
    await running?.close();
    jest.resetModules();
    const React = require('react') as typeof import('react');
    const { render } = require('../../../utils/testing/renderer') as typeof import('../../../utils/testing/renderer');
    const { PersistQueryClientProvider } = require('@tanstack/react-query-persist-client');
    const { queryClient } = require('../../clients') as typeof import('../../clients');
    const { clientPersister } = require('../../queryClientPersister') as typeof import('../../queryClientPersister');
    const { useFlag } = require('./useFlag') as typeof import('./useFlag');

    const seen: boolean[] = [];
    const Consumer = () => {
        const value = useFlag('ownExchangeSwap');
        seen.push(value);
        return null;
    };
    let remount = () => { };
    const Screen = () => {
        const [visit, setVisit] = React.useState(0);
        remount = () => setVisit((current) => current + 1);
        return <>{Array.from({ length: consumers }, (_, index) => <Consumer key={`${visit}-${index}`} />)}</>;
    };
    const { unmount } = await render(
        <PersistQueryClientProvider client={queryClient} persistOptions={{ persister: clientPersister, buster: '1', maxAge: Infinity }}>
            <Screen />
        </PersistQueryClientProvider>
    );
    const advance = (ms: number) => React.act(async () => { await advanceClock(ms); });
    await advance(SECOND);

    return {
        advance,
        seen,
        value: () => seen[seen.length - 1],
        change: (next: Partial<typeof mockState>) => React.act(async () => {
            Object.assign(mockState, next);
            mockListeners.forEach((listener) => listener());
        }),
        remount: () => React.act(async () => { remount(); }),
        unmount,
        close: async () => {
            await unmount();
            queryClient.clear();
            running = null;
        }
    };
}

async function start(consumers?: number) {
    running = await launch(consumers);
    return running;
}

beforeEach(() => {
    startClock(START);
    jest.clearAllMocks();
    mockStored.clear();
    Object.assign(mockState, { isTestnet: false, account: 'A' });
});

afterEach(async () => {
    await running?.close();
    jest.useRealTimers();
});

describe('useFlag: loading and refreshing', () => {
    it('uses the default until the server answers, then the server value', async () => {
        respond(response(true));
        const app = await start();
        expect(app.seen[0]).toBe(false);
        expect(app.value()).toBe(true);
        expect(mockRequest).toHaveBeenCalledWith(
            'https://connect.test/flags',
            { network: 'mainnet', addresses: ['A'], appVersion: '2.5.46', platform: 'ios' },
            { timeout: 5000 }
        );
    });

    it('follows a change on the next poll, at the ttl the server sent', async () => {
        respond(response(true, 120));
        const app = await start();
        respond(response(false));
        await app.advance(MINUTE);
        expect(app.value()).toBe(true);
        await app.advance(MINUTE + LATENCY);
        expect(app.value()).toBe(false);
    });

    it('ignores unknown flags and values of the wrong type', async () => {
        respond({ flags: { ownExchangeSwap: 'yes', somethingNew: true }, rev: 'r', ttl: 60 });
        expect((await start()).value()).toBe(false);
    });

    // fetchFlags resolves a malformed body to "no flags": a safe default, not the last known value
    it('returns to the default on a malformed response and recovers on the next poll', async () => {
        respond(response(true));
        const app = await start();
        respond(response(1));
        await app.advance(MINUTE + LATENCY);
        expect(app.value()).toBe(false);
        respond(response(true));
        await app.advance(MINUTE + LATENCY);
        expect(app.value()).toBe(true);
    });

    it('shares one request between consumers and stops polling when they are gone', async () => {
        respond(response(true));
        const app = await start(5);
        expect(mockRequest).toHaveBeenCalledTimes(1);
        await app.unmount();
        await app.advance(2 * HOUR);
        expect(mockRequest).toHaveBeenCalledTimes(1);
    });

    it('does not request anything without a wallet', async () => {
        mockState.account = null;
        respond(response(true));
        const app = await start();
        expect(app.value()).toBe(false);
        expect(mockRequest).not.toHaveBeenCalled();
    });

    it('keeps networks and accounts apart', async () => {
        mockRequest.mockImplementation((_: string, { network, addresses }: any) => new Promise((resolve) => setTimeout(
            () => resolve({ data: response(network === 'mainnet' && addresses[0] === 'A') }), LATENCY
        )));
        const app = await start();
        expect(app.value()).toBe(true);
        await app.change({ isTestnet: true });
        expect(app.value()).toBe(false);
        await app.advance(SECOND);
        expect(app.value()).toBe(false);
        await app.change({ isTestnet: false, account: 'B' });
        await app.advance(SECOND);
        expect(app.value()).toBe(false);
        await app.change({ account: 'A' });
        expect(app.value()).toBe(true);
    });
});

describe('useFlag: how long a value is trusted', () => {
    it('keeps the last value for an hour of network failures, then re-renders with the default', async () => {
        respond(response(true));
        const app = await start();
        goOffline();
        await app.advance(59 * MINUTE);
        expect(app.value()).toBe(true);
        await app.advance(MINUTE);
        expect(app.value()).toBe(false);
    });

    it('keeps a fresh value over an offline restart, but not an expired one', async () => {
        respond(response(true));
        const first = await start();
        await first.advance(5 * SECOND);
        goOffline();
        const second = await start();
        expect(second.value()).toBe(true);
        await second.close();
        jest.setSystemTime(START + HOUR + MINUTE);
        expect((await start()).value()).toBe(false);
    });

    // A poll rarer than the maximum age used to switch the flag off for most of every ttl
    it('does not drop a flag of a healthy server that sends a long ttl', async () => {
        respond(response(true, 24 * 60 * 60));
        const app = await start();
        app.seen.length = 0;
        for (let minute = 0; minute < 5 * 60; minute++) {
            await app.advance(MINUTE);
        }
        expect(app.seen).not.toContain(false);
        expect(mockRequest.mock.calls.length).toBeGreaterThan(5);
    });

    // The clock ran ahead when the flags were saved and was corrected before the relaunch
    it('does not trust flags saved with a future date', async () => {
        jest.setSystemTime(START + 24 * HOUR);
        respond(response(true));
        const first = await start();
        await first.advance(5 * SECOND);
        await first.close();

        jest.setSystemTime(START);
        goOffline();
        const second = await start();
        expect(second.value()).toBe(false);
    });

    it.each([10 * MINUTE, 24 * HOUR])('expires after an hour of outage when the clock is moved back by %d ms', async (shift) => {
        respond(response(true));
        const app = await start();
        goOffline();
        jest.setSystemTime(Date.now() - shift);
        await app.advance(HOUR + SECOND);
        expect(app.value()).toBe(false);
    });

    it('does not trust a value dated in the future when a screen opens after the clock was moved back', async () => {
        respond(response(true));
        const app = await start();
        goOffline();
        jest.setSystemTime(Date.now() - 24 * HOUR);
        await app.remount();
        expect(app.value()).toBe(false);
        await app.advance(HOUR);
        expect(app.value()).toBe(false);
    });

    it('tolerates the small steps of clock synchronisation', async () => {
        respond(response(true));
        const app = await start();
        goOffline();
        jest.setSystemTime(Date.now() - 5 * SECOND);
        await app.remount();
        expect(app.value()).toBe(true);
    });

    it('asks the server on return to the app when the clock was moved back meanwhile', async () => {
        respond(response(true, 30 * 60));
        const app = await start();
        const { focusManager } = require('@tanstack/react-query') as typeof import('@tanstack/react-query');
        focusManager.setFocused(false);
        jest.setSystemTime(Date.now() - 24 * HOUR);
        respond(response(false));
        focusManager.setFocused(true);
        await app.advance(SECOND);
        expect(app.value()).toBe(false);
        respond(response(true));
        await app.advance(MINUTE + LATENCY);
        expect(app.value()).toBe(true);
    });

    it('uses the default after the clock is moved forward until the next poll', async () => {
        respond(response(true));
        const app = await start();
        jest.setSystemTime(Date.now() + 24 * HOUR);
        await app.remount();
        expect(app.value()).toBe(false);
        await app.advance(MINUTE + LATENCY);
        expect(app.value()).toBe(true);
    });
});
