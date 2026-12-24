import '../utils/testing/reactNativeGlobals';
import { advanceClock, startClock } from '../utils/testing/clock';

const mockStored = new Map<string, string>();
const mockRequest = jest.fn();
const mockTrack = jest.fn();
const mockToast = jest.fn();
const mockOpenURL = jest.fn();
const mockBackHandlers = new Set<() => boolean>();
let mockTestnet = false;
const mockNetworkListeners = new Set<() => void>();
const mockUseNetwork = () => {
    const { useSyncExternalStore } = require('react') as typeof import('react');
    const isTestnet = useSyncExternalStore((listener) => {
        mockNetworkListeners.add(listener);
        return () => mockNetworkListeners.delete(listener);
    }, () => mockTestnet);
    return { isTestnet };
};
let mockPlatform: 'ios' | 'android' = 'ios';
let mockVersion: string | null = '2.5.45';

jest.mock('axios', () => ({ get: mockRequest }));
jest.mock('expo-application', () => ({ get nativeApplicationVersion() { return mockVersion; } }));
jest.mock('react-native', () => ({
    Platform: { get OS() { return mockPlatform; } },
    Linking: { openURL: mockOpenURL },
    BackHandler: {
        addEventListener: (_: string, handler: () => boolean) => {
            mockBackHandlers.add(handler);
            return { remove: () => mockBackHandlers.delete(handler) };
        }
    },
    View: 'View',
    Text: 'Text'
}));
jest.mock('react-native-modal', () => 'Modal');
jest.mock('@intercom/intercom-react-native', () => ({ __esModule: true, default: {}, Space: {} }));
jest.mock('@react-navigation/native', () => ({ StackActions: require('@react-navigation/routers').StackActions }));
jest.mock('@ton/ton', () => ({ TonClient4: class { } }));
// Only used by linking; its dependency is an ES module jest does not transform
jest.mock('query-string', () => ({}));
jest.mock('../storage/storage', () => ({
    storageQuery: {
        set: (key: string, value: string) => mockStored.set(key, value),
        getString: (key: string) => mockStored.get(key),
        delete: (key: string) => mockStored.delete(key)
    }
}));
jest.mock('../engine/resolveWhalesConnectEndpoint', () => ({ resolveWhalesConnectEndpoint: () => 'https://connect.test' }));
jest.mock('../engine/hooks/network', () => ({ useNetwork: () => mockUseNetwork() }));
jest.mock('../engine/hooks', () => ({ useNetwork: () => mockUseNetwork(), useTheme: () => ({}) }));
jest.mock('../engine/hooks/support/useSupportAuth', () => ({ useIntercomLoginRetry: () => jest.fn(), useSupportAuthState: () => true }));
jest.mock('../i18n/t', () => ({ t: (key: string) => key }));
jest.mock('./styles', () => ({ Typography: {} }));
jest.mock('./RoundButton', () => ({ RoundButton: 'RoundButton' }));
jest.mock('./toast/ToastProvider', () => ({ useToaster: () => ({ show: mockToast }) }));
jest.mock('../analytics/mixpanel', () => ({ MixpanelEvent: { ForceUpdate: 'force_update', ButtonPress: 'press' }, trackEvent: mockTrack }));

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const START = new Date('2026-12-21T10:00:00Z').getTime();

const config = (minimal?: string, androidMinimal: string | undefined = minimal) => ({
    ios: { minimal, critical: '2.5.40', latest: '2.5.46', url: 'store://ios' },
    android: { minimal: androidMinimal, critical: '2.5.40', latest: '2.5.46', url: 'store://android' },
    createdAt: 1,
    updatedAt: 1
});
const LATENCY = 300;
const respondAfter = (ms: number, data: unknown) =>
    mockRequest.mockImplementation(() => new Promise((resolve) => setTimeout(() => resolve({ data }), ms)));
const respond = (data: unknown) => respondAfter(LATENCY, data);
const goOffline = () => mockRequest.mockImplementation(async () => { throw new Error('Network Error'); });

type Launched = Awaited<ReturnType<typeof launch>>;
let running: Launched | null = null;

// A cold start: every module is evaluated again, only the on-device storage survives
async function launch() {
    await running?.close();
    jest.resetModules();
    const React = require('react') as typeof import('react');
    const { render, findAll } = require('../utils/testing/renderer') as typeof import('../utils/testing/renderer');
    const { PersistQueryClientProvider } = require('@tanstack/react-query-persist-client');
    const { useIsRestoring } = require('@tanstack/react-query') as typeof import('@tanstack/react-query');
    const { BaseNavigationContainer, createNavigationContainerRef, useNavigationBuilder, createNavigatorFactory } =
        require('@react-navigation/core') as any;
    const { StackRouter } = require('@react-navigation/routers');
    const { queryClient } = require('../engine/clients') as typeof import('../engine/clients');
    const { clientPersister } = require('../engine/queryClientPersister') as typeof import('../engine/queryClientPersister');
    const { ForceUpdateGate } = require('./ForceUpdateGate') as typeof import('./ForceUpdateGate');

    const navRef = createNavigationContainerRef();
    const Stack = createNavigatorFactory(({ children }: any) => {
        const { state, descriptors, NavigationContent } = useNavigationBuilder(StackRouter, { children });
        return <NavigationContent>{state.routes.map((route: any) => descriptors[route.key].render())}</NavigationContent>;
    })();
    const blockedDismissal = jest.fn();
    const Screen = ({ navigation, route }: any) => {
        React.useEffect(() => {
            if (route.name === 'Guarded') {
                return navigation.addListener('beforeRemove', (e: any) => {
                    blockedDismissal();
                    e.preventDefault();
                });
            }
        }, [navigation, route.name]);
        return null;
    };

    const App = () => {
        const ready = !useIsRestoring();
        return (
            <>
                <BaseNavigationContainer ref={navRef}>
                    <Stack.Navigator>
                        {['Home', 'Transfer', 'AppAuth', 'Guarded'].map((name) => <Stack.Screen key={name} name={name} component={Screen} />)}
                    </Stack.Navigator>
                </BaseNavigationContainer>
                <ForceUpdateGate ready={ready} navRef={navRef} />
            </>
        );
    };
    // Root remounts everything below it on an in-app reboot (see RebootContext)
    let reboot = () => { };
    const Root = () => {
        const [session, setSession] = React.useState(0);
        reboot = () => setSession((current) => current + 1);
        return (
        <PersistQueryClientProvider key={session} client={queryClient} persistOptions={{ persister: clientPersister, buster: '1', maxAge: Infinity }}>
            <App />
        </PersistQueryClientProvider>
        );
    };
    const { container, unmount } = await render(<Root />);
    const advance = (ms: number) => React.act(async () => { await advanceClock(ms); });
    // Restore from disk, the first request and the dismissal delay
    await advance(SECOND);

    return {
        advance,
        switchNetwork: (isTestnet: boolean) => React.act(async () => {
            mockTestnet = isTestnet;
            mockNetworkListeners.forEach((listener) => listener());
        }),
        blockedDismissal,
        reboot: () => React.act(async () => { reboot(); }),
        navigate: (name: string) => React.act(async () => { navRef.navigate(name); }),
        goBack: () => React.act(async () => { navRef.goBack(); }),
        route: () => navRef.getCurrentRoute().name,
        dialogVisible: () => findAll(container, 'Modal').some((modal) => modal.props.isVisible),
        press: (title: string) => React.act(async () => {
            await findAll(container, 'RoundButton').find((button) => button.props.title === title)!.props.onPress();
        }),
        close: async () => {
            await unmount();
            queryClient.clear();
            running = null;
        }
    };
}

async function start() {
    running = await launch();
    return running;
}

beforeEach(() => {
    startClock(START);
    jest.clearAllMocks();
    mockStored.clear();
    mockBackHandlers.clear();
    mockTestnet = false;
    mockPlatform = 'ios';
    mockVersion = '2.5.45';
});

afterEach(async () => {
    await running?.close();
    jest.useRealTimers();
});

describe('ForceUpdateGate: when the app is blocked', () => {
    it('blocks a build below the minimal version confirmed by the server', async () => {
        respond(config('2.5.46'));
        const app = await start();
        expect(app.dialogVisible()).toBe(true);
        expect([...mockBackHandlers].map((handler) => handler())).toEqual([true]);
        expect(mockTrack).toHaveBeenCalledWith('force_update', { platform: 'ios', currentVersion: '2.5.45', minimal: '2.5.46' }, false);
    });

    it('does not block without a network, a config, a valid response or a known version', async () => {
        goOffline();
        expect((await start()).dialogVisible()).toBe(false);
        respond('<html>captive portal</html>');
        expect((await start()).dialogVisible()).toBe(false);
        respond({ ...config('2.5.46'), android: undefined });
        expect((await start()).dialogVisible()).toBe(false);
        respond(config(undefined));
        expect((await start()).dialogVisible()).toBe(false);
        mockVersion = null;
        respond(config('2.5.46'));
        expect((await start()).dialogVisible()).toBe(false);
    });

    it('stays out of the way while a slow request is pending, then blocks', async () => {
        respondAfter(4 * SECOND, config('2.5.46'));
        const app = await start();
        expect(app.dialogVisible()).toBe(false);
        await app.advance(5 * SECOND);
        expect(app.dialogVisible()).toBe(true);
    });

    it('recovers from timeouts and follows the platform section', async () => {
        mockPlatform = 'android';
        goOffline();
        const app = await start();
        await app.advance(10 * SECOND);
        respond(config('2.5.40', '2.5.46'));
        await app.advance(30 * SECOND);
        expect(app.dialogVisible()).toBe(true);
        await app.press('update.callToAction');
        expect(mockOpenURL).toHaveBeenCalledWith('store://android');
    });

    it('reports a store link that cannot be opened and stays blocked', async () => {
        respond(config('2.5.46'));
        mockOpenURL.mockRejectedValueOnce(new Error('No activity found'));
        const app = await start();
        await app.press('update.callToAction');
        expect(mockToast).toHaveBeenCalledWith({ message: 'common.somethingWentWrong', type: 'error' });
        expect(app.dialogVisible()).toBe(true);
    });
});

describe('ForceUpdateGate: when the requirement is removed', () => {
    it('unblocks a running app on the next poll and records a later block again', async () => {
        respond(config('2.5.46'));
        const app = await start();
        respond(config(undefined));
        await app.advance(2 * MINUTE + LATENCY);
        expect(app.dialogVisible()).toBe(false);
        expect(mockBackHandlers.size).toBe(0);

        respond(config('2.5.46'));
        await app.advance(2 * MINUTE + SECOND);
        expect(app.dialogVisible()).toBe(true);
        expect(mockTrack.mock.calls.filter(([event]) => event === 'force_update')).toHaveLength(2);
    });

    it('unblocks as soon as the app returns from the background', async () => {
        respond(config('2.5.46'));
        const app = await start();
        const { focusManager } = require('@tanstack/react-query') as typeof import('@tanstack/react-query');
        focusManager.setFocused(false);
        await app.advance(MINUTE);
        respond(config(undefined));
        focusManager.setFocused(true);
        await app.advance(SECOND);
        expect(app.dialogVisible()).toBe(false);
    });

    // A confirmed requirement survives an outage in the same session, and only there
    it('keeps a confirmed block through a network failure until the network or a restart lifts it', async () => {
        respond(config('2.5.46'));
        const app = await start();
        goOffline();
        await app.advance(10 * MINUTE);
        expect(app.dialogVisible()).toBe(true);
        respond(config(undefined));
        await app.advance(31 * SECOND);
        expect(app.dialogVisible()).toBe(false);
    });

    it('retains the confirmed requirement after a clock correction within the session', async () => {
        respond(config('2.5.46'));
        const app = await start();
        expect(app.dialogVisible()).toBe(true);
        mockRequest.mockClear();
        jest.setSystemTime(Date.now() - 10 * MINUTE);
        await app.advance(2 * MINUTE + SECOND);
        expect(mockRequest).toHaveBeenCalled();
        expect(app.dialogVisible()).toBe(true);
    });

    it.each([['back', -DAY], ['forward', DAY]])('lifts the requirement after the clock is moved %s', async (_, shift) => {
        respond(config('2.5.46'));
        const app = await start();
        jest.setSystemTime(Date.now() + shift);
        await app.advance(2 * MINUTE + SECOND);
        expect(app.dialogVisible()).toBe(true);
        respond(config(undefined));
        await app.advance(2 * MINUTE + SECOND);
        expect(app.dialogVisible()).toBe(false);
    });

    // Correcting the clock means leaving for the system settings and coming back
    it('asks the server on return to the app when the clock was moved back meanwhile', async () => {
        respond(config('2.5.46'));
        const app = await start();
        const { focusManager } = require('@tanstack/react-query') as typeof import('@tanstack/react-query');
        focusManager.setFocused(false);
        jest.setSystemTime(Date.now() - DAY);
        respond(config(undefined));
        focusManager.setFocused(true);
        await app.advance(SECOND);
        expect(app.dialogVisible()).toBe(false);
    });

    it('confirms the persisted requirement even when the clock is behind the one that saved it', async () => {
        respond(config('2.5.46'));
        const first = await start();
        await first.advance(5 * SECOND);
        await first.close();
        jest.setSystemTime(START - DAY);
        expect((await start()).dialogVisible()).toBe(true);
    });

    it('keeps a confirmed block over an in-app reboot during an outage, whatever the clock says', async () => {
        respond(config('2.5.46'));
        const app = await start();
        await app.advance(5 * SECOND);
        goOffline();
        for (const shift of [0, -DAY, 2 * DAY]) {
            jest.setSystemTime(Date.now() + shift);
            await app.reboot();
            await app.advance(2 * SECOND);
            expect(app.dialogVisible()).toBe(true);
        }
    });

    it('does not block an offline restart on the persisted requirement', async () => {
        respond(config('2.5.46'));
        const first = await start();
        await first.advance(5 * SECOND);
        expect(mockStored.size).toBe(1);
        goOffline();
        const second = await start();
        await second.advance(5 * MINUTE);
        expect(second.dialogVisible()).toBe(false);
    });

    // The clock ran ahead when the config was saved and was corrected before the relaunch
    it('does not block an offline restart on a requirement saved with a future date', async () => {
        jest.setSystemTime(START + 24 * HOUR);
        respond(config('2.5.46'));
        const first = await start();
        await first.advance(5 * SECOND);
        await first.close();

        jest.setSystemTime(START);
        goOffline();
        const second = await start();
        await second.advance(5 * MINUTE);
        expect(second.dialogVisible()).toBe(false);
    });

    it('asks the server on a restart even when the persisted config was saved in the future', async () => {
        jest.setSystemTime(START + 24 * HOUR);
        respond(config('2.5.46'));
        const first = await start();
        await first.advance(5 * SECOND);
        await first.close();

        jest.setSystemTime(START);
        respond(config(undefined));
        mockRequest.mockClear();
        const second = await start();
        expect(mockRequest).toHaveBeenCalledTimes(1);
        expect(second.dialogVisible()).toBe(false);
    });
});

describe('ForceUpdateGate: restarts and networks', () => {
    it('confirms the config on every launch, even right after the previous one', async () => {
        respond(config('2.5.46'));
        const first = await start();
        await first.advance(5 * SECOND);
        mockRequest.mockClear();
        const second = await start();
        expect(mockRequest).toHaveBeenCalledTimes(1);
        expect(second.dialogVisible()).toBe(true);
    });

    it('keeps mainnet and testnet requirements apart', async () => {
        mockRequest.mockImplementation((url: string) => new Promise((resolve) => setTimeout(
            () => resolve({ data: config(url.endsWith('/testnet') ? '2.5.46' : undefined) }), LATENCY
        )));
        const app = await start();
        expect(app.dialogVisible()).toBe(false);
        await app.switchNetwork(true);
        await app.advance(SECOND);
        expect(app.dialogVisible()).toBe(true);
        await app.switchNetwork(false);
        await app.advance(SECOND);
        expect(app.dialogVisible()).toBe(false);
    });
});

describe('ForceUpdateGate: a network selected right after a restart', () => {
    it('is confirmed as well, although its persisted config is only seconds old', async () => {
        mockTestnet = true;
        respond(config('2.5.46'));
        const first = await start();
        await first.advance(2 * SECOND);
        await first.switchNetwork(false);
        await first.advance(2 * SECOND);

        const second = await start();
        mockRequest.mockClear();
        await second.switchNetwork(true);
        expect(second.dialogVisible()).toBe(false);
        await second.advance(SECOND);
        expect(mockRequest).toHaveBeenCalledWith('https://connect.test/appconfig/versions/testnet', { timeout: 5000 });
        expect(second.dialogVisible()).toBe(true);
    });
});

describe('ForceUpdateGate: navigation', () => {
    it('dismisses open modal routes before showing the dialog', async () => {
        respond(config(undefined));
        const app = await start();
        await app.navigate('Transfer');
        respond(config('2.5.46'));
        await app.advance(2 * MINUTE + LATENCY);
        expect(app.route()).toBe('Home');
        await app.advance(SECOND);
        expect(app.dialogVisible()).toBe(true);
    });

    // Popping the lock screen would leave the wallet open without a PIN once the block is lifted
    it('does not dismiss the lock screen, and blocks once it is passed', async () => {
        respond(config(undefined));
        const app = await start();
        await app.navigate('Transfer');
        await app.navigate('AppAuth');
        respond(config('2.5.46'));
        await app.advance(2 * MINUTE + SECOND);
        expect(app.route()).toBe('AppAuth');
        expect(app.dialogVisible()).toBe(false);

        await app.goBack();
        await app.advance(SECOND);
        expect(app.route()).toBe('Home');
        expect(app.dialogVisible()).toBe(true);
    });

    // On iOS react-native-screens dismisses a React Native Modal to present its own screen, so a
    // dialog that is not presented again would leave a blocked app usable
    it('makes way for a lock screen that opens over the dialog and returns after it', async () => {
        respond(config('2.5.46'));
        const app = await start();
        await app.navigate('AppAuth');
        expect(app.dialogVisible()).toBe(false);
        await app.advance(2 * MINUTE + SECOND);
        expect(app.route()).toBe('AppAuth');

        await app.goBack();
        await app.advance(SECOND);
        expect(app.dialogVisible()).toBe(true);
        expect(mockTrack.mock.calls.filter(([event]) => event === 'force_update')).toHaveLength(1);
    });

    it('dismisses a route opened by a link over the dialog and presents the dialog again', async () => {
        respond(config('2.5.46'));
        const app = await start();
        await app.navigate('Transfer');
        expect(app.route()).toBe('Home');
        expect(app.dialogVisible()).toBe(false);
        await app.advance(SECOND);
        expect(app.dialogVisible()).toBe(true);
    });
});

it('does not repeatedly dismiss a protected route while the requirement stays active', async () => {
    respond(config(undefined));
    const app = await start();
    await app.navigate('Guarded');
    respond(config('2.5.46'));
    await app.advance(2 * MINUTE + SECOND);
    await app.advance(SECOND);
    expect(app.route()).toBe('Guarded');
    expect(app.blockedDismissal).toHaveBeenCalledTimes(1);
    expect(app.dialogVisible()).toBe(true);
});
