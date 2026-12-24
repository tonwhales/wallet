import '../utils/testing/reactNativeGlobals';
import { act, useSyncExternalStore } from 'react';
import { BaseNavigationContainer, createNavigationContainerRef, createNavigatorFactory, useNavigationBuilder } from '@react-navigation/core';
import { StackRouter } from '@react-navigation/routers';
import { findAll, HostNode, render } from '../utils/testing/renderer';
import { advanceClock, startClock } from '../utils/testing/clock';
import { resolveOnboarding } from '../fragments/resolveOnboarding';
import { AppAuthFragment } from '../fragments/AppAuthFragment';
import { SessionWatcher } from './SessionWatcher';
import { useLinksSubscription } from '../engine/hooks/appstate/useLinksSubscription';
import { CachedLinking, handleLinkReceived } from '../utils/CachedLinking';
import { ForceUpdateGate } from './ForceUpdateGate';

// The real gate, session watcher, lock screen, start route and navigation state together.
// Only the server config, key storage, app state events and native views are replaced

const mockConfig = { minimal: undefined as string | undefined, listeners: new Set<() => void>() };
const mockAppState = { currentState: 'active', listeners: new Set<(state: string) => void>() };
const mockBackHandlers: (() => boolean)[] = [];
const mockStorage = new Map<string, any>();
let mockLock = true;

jest.mock('react-native', () => ({
    Platform: { OS: 'ios', select: (options: any) => options.ios },
    AppState: {
        get currentState() { return mockAppState.currentState; },
        addEventListener: (_: string, listener: (state: string) => void) => {
            mockAppState.listeners.add(listener);
            return { remove: () => mockAppState.listeners.delete(listener) };
        }
    },
    BackHandler: {
        addEventListener: (_: string, handler: () => boolean) => {
            mockBackHandlers.push(handler);
            return { remove: () => mockBackHandlers.splice(mockBackHandlers.indexOf(handler), 1) };
        }
    },
    Alert: {}, NativeModules: {}, Linking: { addEventListener: jest.fn(), getInitialURL: async () => null }, View: 'View', Text: 'Text'
}));
jest.mock('query-string', () => ({}));
jest.mock('expo-camera', () => ({}));
jest.mock('@react-navigation/native', () => {
    const core = require('@react-navigation/core') as any;
    return {
        ...core,
        StackActions: require('@react-navigation/routers').StackActions,
    };
});
jest.mock('react-native-modal', () => 'Modal');
jest.mock('react-native-safe-area-context', () => ({ useSafeAreaInsets: () => ({ bottom: 0 }) }));
jest.mock('@expo/react-native-action-sheet', () => ({ useActionSheet: () => ({}) }));
jest.mock('@intercom/intercom-react-native', () => ({ __esModule: true, default: {}, Space: {} }));
jest.mock('expo-application', () => ({ nativeApplicationVersion: '2.5.45' }));
jest.mock('../engine/hooks/useAppVersionsConfig', () => {
    const { useSyncExternalStore } = require('react') as typeof import('react');
    const useMinimal = () => useSyncExternalStore(
        (listener) => { mockConfig.listeners.add(listener); return () => mockConfig.listeners.delete(listener); },
        () => mockConfig.minimal
    );
    return {
        useAppVersionsConfirmed: () => true,
        useAppVersionsConfig: () => {
            const platform = { minimal: useMinimal(), critical: '1.0.0', latest: '2.5.46', url: 'store://' };
            return { isSuccess: true, data: { ios: platform, android: platform } };
        }
    };
});
jest.mock('../engine/hooks', () => ({
    useNetwork: () => ({ isTestnet: false }), useTheme: () => ({}), useCurrentAddress: () => ({ tonAddress: 'A' })
}));
jest.mock('../engine/hooks/settings', () => ({ useLockAppWithAuthState: () => [mockLock] }));
jest.mock('../engine/state/lockAppWithAuthState', () => ({ getLockAppWithAuthState: () => mockLock }));
jest.mock('../engine/hooks/support/useSupportAuth', () => ({ useIntercomLoginRetry: () => jest.fn(), useSupportAuthState: () => true }));
jest.mock('../engine/hooks/appstate', () => ({ useBiometricsState: () => null, useSetBiometricsState: () => jest.fn() }));
jest.mock('../engine/hooks/accounts/useLogoutAndReset', () => ({ useLogoutAndReset: () => jest.fn() }));
jest.mock('../engine/hooks/holders/useHasHoldersProducts', () => ({ getHasHoldersProducts: () => false }));
jest.mock('../storage/storage', () => ({ storage: { getBoolean: (key: string) => mockStorage.get(key) } }));
jest.mock('../storage/appState', () => ({
    getAppState: () => ({ selected: 0, addresses: [{}] }), getCurrentAddress: () => ({ address: 'A' }),
    getLedgerSelected: () => null, isAddressSecured: () => true, canUpgradeAppState: () => false
}));
jest.mock('../storage/secureStorage', () => ({
    PasscodeState: { Set: 'set' }, BiometricsState: { InUse: 'in-use' }, getPasscodeState: () => 'set',
    loadKeyStorageType: () => 'secure-store', getPasscodeLength: () => 6
}));
jest.mock('../storage/walletKeys', () => ({}));
jest.mock('../utils/walletAuth', () => ({
    loadCurrentWalletKeysWithDelay: async (pin: string) => { if (pin !== '123456') { throw Error('Wrong PIN'); } }
}));
jest.mock('../utils/biometricsReenable', () => ({ offerBiometricsReenable: jest.fn() }));
jest.mock('expo-notifications', () => ({ addNotificationResponseReceivedListener: jest.fn() }));
jest.mock('expo-splash-screen', () => ({ hideAsync: jest.fn() }));
jest.mock('../utils/holders/resolveSearchParams', () => ({}));
jest.mock('../utils/holders/queryParamsStore', () => ({}));
jest.mock('../engine/types', () => ({}));
jest.mock('../fragments/secure/dapps/TonConnectAuthenticateFragment', () => ({ TonConnectAuthType: { Link: 'Link' } }));
jest.mock('../utils/link-navigator/useLinkNavigator', () => ({ useLinkNavigator: () => mockOpenLastLink }));
jest.mock('../utils/url/resolveUrl', () => ({ resolveUrl: (link: string) => link }));
jest.mock('./secure/AuthWalletKeys', () => ({
    updateLastAuthTimestamp: () => mockStorage.set('lastAuth', Date.now()), getLastAuthTimestamp: () => mockStorage.get('lastAuth')
}));
jest.mock('../fragment', () => ({ fragment: (component: any) => component }));
jest.mock('./AppBlurContext', () => ({ useAppBlur: () => ({ blur: false, setBlur: jest.fn(), setAuthInProgress: jest.fn() }) }));
jest.mock('./passcode/PasscodeInput', () => ({ PasscodeInput: 'PasscodeInput' }));
jest.mock('./RoundButton', () => ({ RoundButton: 'RoundButton' }));
jest.mock('./styles', () => ({ Typography: {} }));
jest.mock('./toast/ToastProvider', () => ({ useToaster: () => ({ show: jest.fn() }) }));
jest.mock('../i18n/t', () => ({ t: (key: string) => key }));
jest.mock('../analytics/mixpanel', () => ({ MixpanelEvent: {}, trackEvent: jest.fn() }));

const mockOpenLastLink = jest.fn();
const SECOND = 1000;
const MINUTE = 60 * SECOND;

const Stack = createNavigatorFactory(({ children, initialRouteName }: any) => {
    const { state, descriptors, NavigationContent } = useNavigationBuilder(StackRouter, { children, initialRouteName });
    return <NavigationContent>{state.routes.map((route) => descriptors[route.key].render())}</NavigationContent>;
})() as any;
const Screen = () => null;
const Home = () => {
    useLinksSubscription();
    return null;
};

let unmountApp: (() => Promise<void>) | null = null;

async function launch() {
    const navRef = createNavigationContainerRef<any>();
    let session = 0;
    const sessionListeners = new Set<() => void>();
    // As in Navigation: every start and in-app reboot resolves the first route again
    const Session = () => {
        const initial = resolveOnboarding(false, true);
        return (
            <>
                <BaseNavigationContainer ref={navRef}>
                    <Stack.Navigator initialRouteName={initial}>
                        <Stack.Screen name={'Home'} component={Home} />
                        <Stack.Screen name={'Transfer'} component={Screen} />
                        <Stack.Screen name={'AppStartAuth'} component={AppAuthFragment} />
                        <Stack.Screen name={'AppAuth'} component={AppAuthFragment} />
                    </Stack.Navigator>
                </BaseNavigationContainer>
                <SessionWatcher navRef={navRef} />
                <ForceUpdateGate ready={true} navRef={navRef} />
            </>
        );
    };
    const Root = () => {
        const key = useSyncExternalStore((listener) => { sessionListeners.add(listener); return () => sessionListeners.delete(listener); }, () => session);
        return <Session key={key} />;
    };
    const { container, unmount } = await render(<Root />);
    unmountApp = unmount;
    const advance = (ms: number) => act(async () => { await advanceClock(ms); });
    const setAppState = (state: string) => act(async () => {
        mockAppState.currentState = state;
        [...mockAppState.listeners].forEach((listener) => listener(state));
    });
    const pin = (): HostNode | undefined => findAll(container, 'PasscodeInput').pop();

    return {
        advance,
        routes: () => navRef.getRootState().routes.map((route: any) => route.name),
        dialogVisible: () => findAll(container, 'Modal').some((modal) => modal.props.isVisible),
        requireVersion: async (minimal: string | undefined) => {
            await act(async () => {
                mockConfig.minimal = minimal;
                mockConfig.listeners.forEach((listener) => listener());
            });
        },
        navigate: (name: string) => act(async () => { navRef.navigate(name); }),
        setAppState,
        returnAfter: async (ms: number) => {
            await setAppState('background');
            await advance(ms);
            await setAppState('active');
        },
        enterPin: async (value: string) => {
            let accepted = false;
            await act(async () => {
                accepted = await pin()!.props.onEntered(value).then(() => true, () => false);
            });
            return accepted;
        },
        openLink: (name: string) => navRef.navigate(name),
        reboot: () => act(async () => { session++; sessionListeners.forEach((listener) => listener()); })
    };
}

beforeEach(() => {
    startClock(new Date('2026-12-21T10:00:00Z').getTime());
    mockStorage.clear();
    mockConfig.minimal = undefined;
    mockAppState.currentState = 'active';
    mockBackHandlers.length = 0;
    mockLock = true;
    mockOpenLastLink.mockReset();
});

afterEach(async () => {
    await unmountApp?.();
    unmountApp = null;
    jest.useRealTimers();
});

async function launchUnlocked() {
    const app = await launch();
    await app.enterPin('123456');
    expect(app.routes()).toEqual(['Home']);
    return app;
}

describe('the lock on start', () => {
    it('delivers a cold-start link exactly once after a successful PIN', async () => {
        handleLinkReceived('ton://cold');
        const app = await launch();
        await app.enterPin('000000');
        expect(mockOpenLastLink).not.toHaveBeenCalled();
        await app.enterPin('123456');
        expect(mockOpenLastLink).toHaveBeenCalledTimes(1);
        expect(mockOpenLastLink).toHaveBeenCalledWith('ton://cold');
        expect(CachedLinking.getLastLink()).toBeNull();
    });

    it('is still there after the update dialog came and went', async () => {
        mockConfig.minimal = '2.5.46';
        const app = await launch();
        await app.advance(SECOND);
        expect(app.routes()).toEqual(['AppStartAuth']);
        expect(app.dialogVisible()).toBe(true);

        await app.requireVersion(undefined);
        await app.advance(SECOND);
        expect(app.dialogVisible()).toBe(false);
        expect(app.routes()).toEqual(['AppStartAuth']);
        expect(await app.enterPin('000000')).toBe(false);
        expect(app.routes()).toEqual(['AppStartAuth']);
        await app.enterPin('123456');
        expect(app.routes()).toEqual(['Home']);
    });

    it('comes back on an in-app reboot while the app is blocked', async () => {
        const app = await launchUnlocked();
        await app.requireVersion('2.5.46');
        await app.advance(SECOND);
        await app.reboot();
        await app.advance(SECOND);
        expect(app.routes()).toEqual(['AppStartAuth']);
        expect(app.dialogVisible()).toBe(true);
        await app.requireVersion(undefined);
        expect(app.routes()).toEqual(['AppStartAuth']);
    });

    it('is not added for a user who has not enabled it', async () => {
        mockLock = false;
        const app = await launch();
        await app.requireVersion('2.5.46');
        await app.advance(SECOND);
        await app.returnAfter(11 * MINUTE);
        await app.requireVersion(undefined);
        expect(app.routes()).toEqual(['Home']);
    });
});

describe('the lock after ten minutes in the background', () => {
    it('stays when the requirement arrives while it is open', async () => {
        const app = await launchUnlocked();
        await app.navigate('Transfer');
        await app.returnAfter(11 * MINUTE);
        await app.requireVersion('2.5.46');
        await app.advance(SECOND);
        expect(app.routes()).toEqual(['Home', 'Transfer', 'AppAuth']);
        expect(app.dialogVisible()).toBe(false);

        await app.requireVersion(undefined);
        await app.advance(SECOND);
        expect(app.routes()).toEqual(['Home', 'Transfer', 'AppAuth']);
        expect(await app.enterPin('000000')).toBe(false);
        expect(app.routes()).toEqual(['Home', 'Transfer', 'AppAuth']);
    });

    it('stays when it opens while other routes are being dismissed for the dialog', async () => {
        const app = await launchUnlocked();
        await app.advance(11 * MINUTE);
        await app.navigate('Transfer');
        await app.requireVersion('2.5.46');
        await app.advance(200);
        await app.returnAfter(0);
        await app.advance(SECOND);
        expect(app.routes()).toEqual(['Home', 'AppAuth']);
        expect(app.dialogVisible()).toBe(false);
    });

    it('takes precedence over an open dialog, which returns after the PIN', async () => {
        const app = await launchUnlocked();
        await app.requireVersion('2.5.46');
        await app.advance(SECOND);
        expect(app.dialogVisible()).toBe(true);

        await app.returnAfter(11 * MINUTE);
        await app.advance(SECOND);
        expect(app.routes()).toEqual(['Home', 'AppAuth']);
        expect(app.dialogVisible()).toBe(false);
        // The gate swallows the hardware back press, so it cannot pop the lock either
        expect(mockBackHandlers[mockBackHandlers.length - 1]()).toBe(true);

        await app.enterPin('123456');
        await app.advance(SECOND);
        expect(app.routes()).toEqual(['Home']);
        expect(app.dialogVisible()).toBe(true);
    });

    it('does not let a link that waited for the PIN past the dialog', async () => {
        const app = await launchUnlocked();
        await app.requireVersion('2.5.46');
        await app.advance(SECOND);
        await app.returnAfter(11 * MINUTE);
        handleLinkReceived('ton://queued');
        expect(mockOpenLastLink).not.toHaveBeenCalled();
        mockOpenLastLink.mockImplementation(() => app.openLink('Transfer'));
        await app.enterPin('123456');
        await app.advance(SECOND);
        expect(mockOpenLastLink).toHaveBeenCalled();
        expect(app.routes()).toEqual(['Home']);
        expect(app.dialogVisible()).toBe(true);
    });
});

describe('foreground session state', () => {
    it('does not stack a session lock above the startup lock', async () => {
        const app = await launch();
        await app.returnAfter(11 * MINUTE);
        expect(app.routes()).toEqual(['AppStartAuth']);
        await app.enterPin('123456');
        expect(app.routes()).toEqual(['Home']);
    });

    it('remembers a background transition across iOS inactive events', async () => {
        const app = await launchUnlocked();
        await app.setAppState('inactive');
        await app.setAppState('active');
        expect(app.routes()).toEqual(['Home']);
        await app.setAppState('background');
        await app.advance(11 * MINUTE);
        await app.setAppState('inactive');
        await app.setAppState('active');
        expect(app.routes()).toEqual(['Home', 'AppAuth']);
    });
});
