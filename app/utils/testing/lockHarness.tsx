import './reactNativeGlobals';
import { act, useEffect, useState } from 'react';
import { startClock } from './clock';
import { findAll, HostNode, render } from './renderer';

// Import this before anything else in a spec: it replaces the modules below.
//
// Real: AppAuthFragment, NavigationContainer with its Android Back handler, the native variant of
// native-stack, the stack router, and React Native's own BackHandler.android dispatch.
// Replaced: native views and events, key storage and the PIN pad.
// So this shows what JS does with a Back press. Whether Android delivers it needs a device

type StateListener = (state: string) => void;

const mockDevice = {
    pressBack: null as (() => void) | null,
    leftApp: 0,
    authenticating: false,
    openedLinks: 0,
    vetoReset: false,
    alerts: 0,
    resets: 0,
    action: null as null | ((index: number) => void),
    appStateListeners: new Set<StateListener>(),
    biometrics: null as string | null,
    loadKeysWithBiometrics: async () => { },
    blur: [] as boolean[]
};
const mockHost = (name: string) => name;
const PIN = '123456';

// The dispatch order decides who sees a press, so use React Native's code instead of a copy.
// It ships as Flow, which jest does not transform inside node_modules
function mockLoadBackHandler() {
    const { transformFileSync } = require('@babel/core');
    const file = require.resolve('react-native/Libraries/Utilities/BackHandler.android.js');
    const { code } = transformFileSync(file, { configFile: false, babelrc: false, presets: ['babel-preset-expo'], caller: { name: 'metro', platform: 'android' } });
    const module = { exports: {} as any };
    const load = (name: string) => {
        if (name.endsWith('RCTDeviceEventEmitter')) {
            return { __esModule: true, default: { addListener: (_: string, press: () => void) => { mockDevice.pressBack = press; } } };
        }
        if (name.endsWith('NativeDeviceEventManager')) {
            return { __esModule: true, default: { invokeDefaultBackPressHandler: () => { mockDevice.leftApp++; } } };
        }
        return require(name);
    };
    new Function('module', 'exports', 'require', code)(module, module.exports, load);
    return module.exports.default;
}

jest.mock('react-native', () => ({
    Platform: { OS: 'android', select: (options: any) => 'android' in options ? options.android : options.default },
    BackHandler: mockLoadBackHandler(),
    AppState: {
        currentState: 'active',
        addEventListener: (_: string, listener: StateListener) => {
            mockDevice.appStateListeners.add(listener);
            return { remove: () => mockDevice.appStateListeners.delete(listener) };
        }
    },
    I18nManager: { isRTL: false },
    StyleSheet: { create: (styles: any) => styles, absoluteFill: {}, flatten: (style: any) => style },
    Alert: { alert: () => { mockDevice.alerts++; } },
    Linking: { addEventListener: () => ({ remove: () => { } }), getInitialURL: async () => null },
    View: 'View', Text: 'Text'
}));
jest.mock('@react-navigation/native/lib/commonjs/useBackButton', () => jest.requireActual('@react-navigation/native/lib/commonjs/useBackButton.native.js'));
jest.mock('@react-navigation/native/lib/commonjs/useDocumentTitle', () => jest.requireActual('@react-navigation/native/lib/commonjs/useDocumentTitle.native.js'));
jest.mock('@react-navigation/native/lib/commonjs/useLinking', () => jest.requireActual('@react-navigation/native/lib/commonjs/useLinking.native.js'));
jest.mock('@react-navigation/native-stack/lib/commonjs/views/NativeStackView', () => jest.requireActual('@react-navigation/native-stack/lib/commonjs/views/NativeStackView.native.js'));
jest.mock('@react-navigation/native-stack/lib/commonjs/views/HeaderConfig', () => ({ __esModule: true, default: () => null }));
jest.mock('@react-navigation/elements', () => {
    const { createContext } = require('react') as typeof import('react');
    return {
        HeaderBackContext: createContext(undefined), HeaderHeightContext: createContext(undefined), HeaderShownContext: createContext(false),
        getDefaultHeaderHeight: () => 0, getHeaderTitle: () => '', SafeAreaProviderCompat: ({ children }: any) => children
    };
});
jest.mock('react-native-screens', () => ({ Screen: mockHost('Screen'), ScreenStack: mockHost('ScreenStack') }));
jest.mock('react-native-safe-area-context', () => ({
    useSafeAreaInsets: () => ({ top: 0, bottom: 0 }), useSafeAreaFrame: () => ({ width: 400, height: 800 })
}));
// Only used by linking; its dependency is an ES module jest does not transform
jest.mock('query-string', () => ({}));
jest.mock('expo-camera', () => ({}));
jest.mock('@expo/react-native-action-sheet', () => ({ useActionSheet: () => ({ showActionSheetWithOptions: (_: unknown, action: typeof mockDevice.action) => { mockDevice.action = action; } }) }));
jest.mock('../../fragment', () => ({ fragment: (component: any) => component }));
jest.mock('../../engine/hooks', () => ({ useNetwork: () => ({ isTestnet: false }), useTheme: () => ({}) }));
jest.mock('../../engine/hooks/appstate', () => ({ useBiometricsState: () => mockDevice.biometrics, useSetBiometricsState: () => () => { } }));
jest.mock('../../engine/hooks/accounts/useLogoutAndReset', () => ({ useLogoutAndReset: () => () => { mockDevice.resets++; } }));
jest.mock('../../engine/hooks/holders/useHasHoldersProducts', () => ({ getHasHoldersProducts: () => false }));
jest.mock('../../engine/state/lockAppWithAuthState', () => ({ getLockAppWithAuthState: () => true }));
jest.mock('../../fragments/resolveOnboarding', () => ({ resolveOnboarding: () => 'Home' }));
jest.mock('../../storage/appState', () => ({ getCurrentAddress: () => ({ address: 'A' }) }));
jest.mock('../../storage/secureStorage', () => ({ BiometricsState: { InUse: 'in-use', NotSet: 'not-set' }, getPasscodeLength: () => 6 }));
jest.mock('../../storage/walletKeys', () => ({
    SecureAuthenticationCancelledError: class extends Error { },
    SecureBiometricKeyInvalidatedError: class extends Error { },
    loadWalletKeys: () => mockDevice.loadKeysWithBiometrics()
}));
jest.mock('../walletAuth', () => ({
    loadCurrentWalletKeysWithDelay: async (pin: string) => { if (pin !== PIN) { throw Error('Wrong PIN'); } }
}));
jest.mock('../biometricsReenable', () => ({ offerBiometricsReenable: () => { }, markBiometricsReenablePending: () => { } }));
jest.mock('../CachedLinking', () => ({ CachedLinking: { openLastLink: () => { mockDevice.openedLinks++; } } }));
jest.mock('../../components/secure/AuthWalletKeys', () => ({ updateLastAuthTimestamp: () => { } }));
jest.mock('../../components/AppBlurContext', () => ({
    useAppBlur: () => ({ blur: false, setBlur: (value: boolean) => mockDevice.blur.push(value), setAuthInProgress: (value: boolean) => { mockDevice.authenticating = value; } })
}));
jest.mock('../../components/passcode/PasscodeInput', () => ({ PasscodeInput: 'PasscodeInput' }));
jest.mock('../../i18n/t', () => ({ t: (key: string) => key }));

export const device = mockDevice;

// What a screen left under the lock does with a Back press. Such screens stay mounted and keep
// their handlers, which run before the one of NavigationContainer
export type CoveredHandler =
    | 'none'
    | 'passes'          // WalletSettings, SimpleTransfer, Changelly: only handle an inner state
    | 'consumes'        // DAppWebView with the back policy 'lock' or 'back', DAppWebViewLocked
    // DAppWebView with the policy 'close'; Transfer and TonConnectAuthenticate that return to a caller
    | 'goes back';

let unmountApp: (() => Promise<void>) | null = null;

export function resetDevice() {
    startClock(new Date('2026-12-21T10:00:00Z').getTime());
    Object.assign(mockDevice, { leftApp: 0, authenticating: false, openedLinks: 0, vetoReset: false, alerts: 0, resets: 0, action: null, biometrics: null, loadKeysWithBiometrics: async () => { }, blur: [] });
    mockDevice.appStateListeners.clear();
}

export async function closeApp() {
    const unmount = unmountApp;
    unmountApp = null;
    try {
        await unmount?.();
    } finally {
        jest.useRealTimers();
    }
}

export async function openApp({ initial = 'Home', covered = 'none' as CoveredHandler } = {}) {
    const { BackHandler } = require('react-native');
    const { NavigationContainer, createNavigationContainerRef } = require('@react-navigation/native') as typeof import('@react-navigation/native');
    const { createNativeStackNavigator } = require('@react-navigation/native-stack') as typeof import('@react-navigation/native-stack');
    const { AppAuthFragment } = require('../../fragments/AppAuthFragment') as typeof import('../../fragments/AppAuthFragment');
    const Stack = createNativeStackNavigator<any>();
    const navRef = createNavigationContainerRef<any>();

    const Home = () => null;
    let updateCovered = () => { };
    const Transfer = ({ navigation }: any) => {
        useEffect(() => navigation.addListener('beforeRemove', (e: any) => {
            if (mockDevice.vetoReset) e.preventDefault();
        }), [navigation]);
        const [version, setVersion] = useState(0);
        updateCovered = () => setVersion((current) => current + 1);
        useEffect(() => {
            if (covered === 'none') {
                return;
            }
            const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
                if (covered === 'goes back') {
                    navigation.goBack();
                }
                return covered !== 'passes';
            });
            return () => subscription.remove();
        }, [version]);
        return null;
    };

    // The options repeat fullScreen and fullScreenModal of app/Navigation.tsx
    const { container, unmount } = await render(
        <NavigationContainer ref={navRef}>
            <Stack.Navigator initialRouteName={initial}>
                <Stack.Screen name={'Home'} component={Home} />
                <Stack.Screen name={'Welcome'} component={Home} />
                <Stack.Screen name={'Transfer'} component={Transfer} options={{ presentation: 'modal' }} />
                <Stack.Screen name={'AppStartAuth'} component={AppAuthFragment} options={{ headerShown: false }} />
                <Stack.Screen
                    name={'AppAuth'}
                    component={AppAuthFragment}
                    options={{ presentation: 'fullScreenModal', headerShown: false, gestureEnabled: false }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
    unmountApp = unmount;
    const routes = (): string[] => navRef.getRootState().routes.map((route: any) => route.name);
    const pinPad = (): HostNode => findAll(container, 'PasscodeInput').pop()!;

    return {
        navRef,
        routes,
        screens: () => findAll(container, 'Screen'),
        navigate: (name: string) => act(async () => { navRef.navigate(name); }),
        // The covered screen registers its handler anew, as DAppWebView does when its page has loaded
        // or changes the back policy. From then on it is asked before anything the lock registered
        updateCovered: () => act(async () => { updateCovered(); }),
        pressBack: () => act(async () => { mockDevice.pressBack!(); }),
        logout: (confirm: boolean) => act(async () => {
            pinPad().props.onLogoutAndReset();
            mockDevice.action!(confirm ? 1 : 0);
        }),
        enterPin: (pin: string) => act(async () => {
            const result = pinPad().props.onEntered(pin);
            if (pin === PIN) await result;
            else await expect(result).rejects.toThrow('Failed to load keys');
        }),
        startBiometrics: () => pinPad().props.onMount(),
        submitPin: (pin: string) => pinPad().props.onEntered(pin),
        useBiometrics: () => act(async () => { await pinPad().props.onMount(); }),
    };
}

export const correctPin = PIN;
