import { closeApp, correctPin, device, resetDevice } from '../../../utils/testing/lockHarness';
import { act, useEffect } from 'react';
import { advanceClock } from '../../../utils/testing/clock';
import { findAll, render } from '../../../utils/testing/renderer';

// Who signs a TonConnect signData request, and what is left of it, when the app goes to the
// background or a link selects another account while the sheet is open.
// Real: the sheet, AuthWalletKeys with the signer check, AppAuth, SessionWatcher, AppBlurContext, the
// account and request state in Recoil, request preparation, two link handlers and native-stack.
// Replaced on top of lockHarness: storages, key decryption, Face ID, the bridge and native views.
// Nothing is signed: keys are numbers, and the "signature" only records which one was used

type Prompt = { key: number, pin?: string, succeed: (key?: number) => void, cancel: () => void };
const prompts: Prompt[] = [];
const sent: { response: any, session: any, to: string }[] = [];
const signedBy: number[] = [];
const opened: string[] = [];
let biometrics: string | null = 'in-use';

const kv = () => {
    const values = new Map<string, any>();
    const get = (key: string) => values.get(key);
    return { getBoolean: get, getString: get, getNumber: get, set: (key: string, value: any) => { values.set(key, value); }, delete: (key: string) => { values.delete(key); }, clearAll: () => values.clear() };
};
const stores = { storage: kv(), sharedStoragePersistence: kv(), storagePersistence: kv(), storageQuery: kv() };
const actual = (path: string) => jest.doMock(path, () => jest.requireActual(path));

jest.doMock('../../../storage/storage', () => stores);
jest.doMock('../../../storage', () => ({ saveErrorLog: () => { } }));
actual('../../../storage/appState');
actual('../../../utils/walletAuth');
actual('../../../components/secure/AuthWalletKeys');
actual('../../../components/AppBlurContext');
actual('../../../utils/CachedLinking');
jest.doMock('../../../storage/secureStorage', () => ({
    BiometricsState: { InUse: 'in-use', NotSet: 'not-set', DontUse: 'dont-use' }, PasscodeState: { Set: 'set', NotSet: 'not-set' },
    getPasscodeState: () => 'set', getBiometricsState: () => biometrics, getPasscodeLength: () => 6
}));
class Cancelled extends Error { }
class Invalidated extends Error { }
jest.doMock('../../../storage/walletKeys', () => ({
    SecureAuthenticationCancelledError: Cancelled, SecureBiometricKeyInvalidatedError: Invalidated,
    loadWalletKeys: (encrypted: Uint8Array, pin?: string) => new Promise((resolve, reject) => {
        const key = encrypted[0];
        const succeed = (id = key) => resolve({ mnemonics: [], keyPair: { publicKey: Buffer.alloc(32, id), secretKey: [id] } });
        if (pin === undefined) {
            prompts.push({ key, succeed, cancel: () => reject(new Cancelled()) });
        } else {
            prompts.push({ key, pin, succeed, cancel: () => { } });
            pin === correctPin ? succeed() : reject(Error('Wrong PIN'));
        }
    })
}));
jest.doMock('../../../utils/checkBiometricsPermissions', () => ({ checkBiometricsPermissions: async () => 'use-passcode' }));
jest.doMock('tweetnacl', () => ({ sign: { detached: (_: unknown, key: Uint8Array) => { signedBy.push(key[0]); return []; } } }));
jest.doMock('@tonconnect/protocol', () => ({
    Base64: { encode: () => 'signature' }, CHAIN: { MAINNET: '-239', TESTNET: '-3' },
    CONNECT_ITEM_ERROR_CODES: { UNKNOWN_ERROR: 0, METHOD_NOT_SUPPORTED: 400 }, CONNECT_EVENT_ERROR_CODES: {},
    SEND_TRANSACTION_ERROR_CODES: {}, SIGN_DATA_ERROR_CODES: { USER_REJECTS_ERROR: 300 },
    SessionCrypto: class { constructor(readonly keys: any) { } }
}));
jest.doMock('../../../engine/api/sendTonConnectResponse', () => ({
    sendTonConnectResponse: async ({ response, sessionCrypto, clientSessionId }: any) => { sent.push({ response, session: sessionCrypto.keys?.publicKey, to: clientSessionId }); }
}));
jest.doMock('../../../engine/hooks/dapps/useExtensions', () => ({}));
jest.doMock('../../../engine/clients', () => ({}));
jest.doMock('../../../engine/contractFromPublicKey', () => ({}));
jest.doMock('../../../engine/effects/onAccountTouched', () => ({ onAccountTouched: () => { } }));
jest.doMock('../../../engine/hooks/staking/useEthena', () => ({ useEthena: () => ({}) }));
jest.doMock('../../../components/WebViewPreloaderContext', () => ({ useWebViewPreloader: () => ({ clearWebViewLocalStorage: () => { } }) }));
jest.doMock('../../../engine/hooks/network', () => ({ useNetwork: () => ({ isTestnet: false }) }));
jest.doMock('../../../engine/hooks/settings', () => ({ useLockAppWithAuthState: () => [true] }));
jest.doMock('../../../engine/hooks/appstate', () => ({
    ...jest.requireActual('../../../engine/hooks/appstate/useSelectedAccount'),
    useBiometricsState: () => biometrics, useSetBiometricsState: () => () => { }
}));
jest.doMock('../../../engine/hooks', () => {
    const { useSelectedAccount } = jest.requireActual('../../../engine/hooks/appstate/useSelectedAccount') as any;
    return {
        useSelectedAccount, useNetwork: () => ({ isTestnet: false }), useTheme: () => ({}),
        useBiometricsState: () => biometrics, useSetBiometricsState: () => () => { },
        useCurrentAddress: () => ({ tonAddress: useSelectedAccount()?.address }),
        get useDeleteActiveRemoteRequests() { return (jest.requireActual('../../../engine/hooks/dapps/useDeleteActiveRemoteRequests') as any).useDeleteActiveRemoteRequests; }
    };
});
jest.doMock('../../../fragment', () => ({
    fragment: (Component: any) => {
        const Fragment = (props: any) => {
            const { AuthWalletKeysContextProvider } = require('../../../components/secure/AuthWalletKeys');
            return <AuthWalletKeysContextProvider><Component {...props} /></AuthWalletKeysContextProvider>;
        };
        return Fragment;
    }
}));
jest.doMock('../../../engine/api/changelly/fetchChangellyTransactionDetails', () => ({ fetchChangellyTransactionDetails: async () => ({ id: 'order' }) }));
jest.doMock('../../../engine/api/fetchAccountTransactions', () => ({ fetchAccountTransactions: async () => [{ lt: '1', hash: 'h' }] }));
jest.doMock('../../../utils/solana/address', () => ({ solanaAddressFromPublicKey: () => 'none' }));
jest.doMock('../../../engine/types', () => ({ WalletVersions: { v4R2: 'v4R2', v5R1: 'v5R1' }, TransactionType: { TON: 'ton' }, isMaestraPushDataIOS: () => false }));
jest.doMock('../../../engine/api/holders/fetchUserState', () => ({ HoldersUserState: { Ok: 'ok' } }));
jest.doMock('../../../utils/link-navigator/useLinkNavigator', () => ({ useLinkNavigator: () => (link: any) => { opened.push(link.type); } }));
jest.doMock('./TonConnectAuthenticateFragment', () => ({ TonConnectAuthType: { Link: 'link' } }));
jest.doMock('../../../engine/holders/dogsUtils', () => ({ setDogsRef: () => { } }));
jest.doMock('../../../components/toast/ToastProvider', () => ({ useToaster: () => ({ show: () => { } }) }));
jest.doMock('../../../components/RoundButton', () => ({ RoundButton: 'RoundButton' }));
jest.doMock('../../../components/ScreenHeader', () => ({ ScreenHeader: 'ScreenHeader' }));
jest.doMock('../../../components/WImage', () => ({ WImage: 'WImage' }));
jest.doMock('../../../components/styles', () => ({ Typography: {} }));
jest.doMock('../../../components/navigation/CloseButton', () => ({ CloseButton: 'CloseButton' }));
const animation = { duration: () => animation, easing: () => animation };
jest.doMock('react-native-reanimated', () => ({ __esModule: true, default: { View: 'View' }, FadeOut: animation, FadeOutUp: animation, SlideInDown: animation, Easing: { bezier: () => ({ factory: () => undefined }) } }));
jest.doMock('expo-blur', () => ({ BlurView: 'BlurView' }));
jest.doMock('expo-application', () => ({ applicationId: 'test' }));
jest.doMock('expo-notifications', () => ({ addNotificationResponseReceivedListener: () => { }, getLastNotificationResponseAsync: async () => null }));
jest.doMock('expo-splash-screen', () => ({ hideAsync: () => { } }));
jest.doMock('expo-status-bar', () => ({ StatusBar: 'StatusBar' }));
jest.doMock('expo-image', () => ({ Image: 'Image' }));
jest.doMock('react-native-permissions', () => ({ openSettings: () => { } }));
Object.assign(require('react-native'), { ScrollView: 'ScrollView', NativeModules: {} });

const { Address } = require('@ton/core') as typeof import('@ton/core');
const { extensionKey } = require('../../../engine/hooks/dapps/useAddExtension') as typeof import('../../../engine/hooks/dapps/useAddExtension');
const A = 1;
const B = 2;
const address = (id: number) => new Address(0, Buffer.alloc(32, id));
const URL = 'https://dapp.example';

// Both accounts are connected to the same dApp, each in a session of its own
function store() {
    Object.values(stores).forEach((one) => one.clearAll());
    const base64 = (size: number, id: number) => Buffer.alloc(size, id).toString('base64');
    stores.storage.set('app_state', JSON.stringify({
        version: 2, selected: 0,
        addresses: [A, B].map((id) => ({ version: 'v5R1', address: address(id).toString(), publicKey: base64(32, id), secretKeyEnc: base64(64, id), utilityKey: base64(32, id) }))
    }));
    for (const id of [A, B]) {
        const key = extensionKey(URL);
        stores.storagePersistence.set(`${address(id)}/connectConnectedApps`, JSON.stringify({ [key]: [{ type: 'remote', sessionKeyPair: { publicKey: `session-${id}`, secretKey: '' }, clientSessionId: `client-${id}`, replyItems: [] }] }));
        stores.storagePersistence.set(`${address(id)}/tonconnect.extensions`, JSON.stringify({ [key]: { date: 0, name: 'dapp', url: URL, iconUrl: '', autoConnectDisabled: false, manifestUrl: '' } }));
    }
    stores.storage.set('lastAuthenticationAt', Date.now());
}

let unmount: (() => Promise<void>) | null = null;

async function launch({ nestedHome = false } = {}) {
    const { NavigationContainer, createNavigationContainerRef } = require('@react-navigation/native') as typeof import('@react-navigation/native');
    const { createNativeStackNavigator } = require('@react-navigation/native-stack') as typeof import('@react-navigation/native-stack');
    const { RecoilRoot } = require('recoil') as typeof import('recoil');
    const { AppBlurContextProvider, useAppBlur } = require('../../../components/AppBlurContext') as typeof import('../../../components/AppBlurContext');
    const { SessionWatcher } = require('../../../components/SessionWatcher') as typeof import('../../../components/SessionWatcher');
    const { AppAuthFragment } = require('../../AppAuthFragment');
    const { TonConnectSignFragment } = require('./TonConnectSignFragment');
    const { TypedNavigation } = require('../../../utils/useTypedNavigation') as typeof import('../../../utils/useTypedNavigation');
    const { useSetAppState } = require('../../../engine/hooks/appstate/useSetAppState');
    const { useConnectPendingRequests } = require('../../../engine/hooks/dapps/useConnectPendingRequests');
    const { usePrepareConnectSignRequest } = require('../../../engine/hooks/dapps/usePrepareConnectSignRequest');
    const { useLinksSubscription } = require('../../../engine/hooks/appstate/useLinksSubscription');
    const { getAppState } = require('../../../storage/appState') as typeof import('../../../storage/appState');
    const { useSetTonConnectExtensions } = require('../../../engine/hooks/dapps/useTonConnectExtenstions');
    const { useSetAppsConnectionsState } = require('../../../engine/hooks/dapps/useSetTonconnectConnections');
    const { useUpdatePendingRequests } = require('../../../engine/hooks/dapps/useUpdatePendingRequests');
    const Stack = createNativeStackNavigator<any>();
    const navRef = createNavigationContainerRef<any>();
    let setExtensions: any, setConnections: any, updateRequestsOf: any;
    let requests: any[] = [], updateRequests: any, updateAppState: any, prepare: any, blurred = false;
    const Home = () => { useLinksSubscription(); return null; };
    const Screen = () => null;
    // LedgerApp keeps its home in a navigator of its own
    const Nested = createNativeStackNavigator<any>();
    const NestedHome = () => <Nested.Navigator><Nested.Screen name={'LedgerHome'} component={Home} /></Nested.Navigator>;
    const Probe = () => {
        [requests, updateRequests] = useConnectPendingRequests();
        updateAppState = useSetAppState();
        setExtensions = useSetTonConnectExtensions();
        setConnections = useSetAppsConnectionsState();
        updateRequestsOf = useUpdatePendingRequests();
        prepare = usePrepareConnectSignRequest({ toaster: { show: () => { } } });
        const { blur } = useAppBlur();
        useEffect(() => { blurred = blur; }, [blur]);
        return null;
    };
    const app = await render(
        <RecoilRoot>
            <AppBlurContextProvider>
                <Probe />
                <NavigationContainer ref={navRef}>
                    <Stack.Navigator initialRouteName={'Home'}>
                        <Stack.Screen name={'Home'} component={nestedHome ? NestedHome : Home} />
                        <Stack.Screen name={'ChangellyOrder'} component={Screen} />
                        <Stack.Screen name={'TonConnectSign'} component={TonConnectSignFragment} options={{ presentation: 'modal' }} />
                        <Stack.Screen name={'AppAuth'} component={AppAuthFragment} options={{ presentation: 'fullScreenModal' }} />
                    </Stack.Navigator>
                </NavigationContainer>
                <SessionWatcher navRef={navRef} />
            </AppBlurContextProvider>
        </RecoilRoot>
    );
    unmount = app.unmount;
    const navigation = new TypedNavigation({
        navigate: (to: any) => navRef.navigate(to), reset: (state: any) => navRef.reset(state)
    });
    const button = (title: string) => findAll(app.container, 'RoundButton').find((b) => b.props.title === title)!.props;
    const pads = () => findAll(app.container, 'PasscodeInput');
    const selected = () => getAppState().addresses[getAppState().selected];
    const change = async (state: string) => {
        require('react-native').AppState.currentState = state;
        await act(async () => { [...device.appStateListeners].forEach((listener) => listener(state)); });
    };
    return {
        routes: () => navRef.getRootState().routes.map((route: any) => route.name),
        selected: () => selected().publicKey[0],
        walletLabels: () => findAll(app.container, 'Text').map(node => node.props.children),
        requests: () => requests.map((request) => request.id),
        blurred: () => blurred,
        padShown: () => pads().length > 0,
        wait: (ms: number) => act(async () => { await advanceClock(ms); }),
        // Selects an account and shows Home, as WalletItem and most links do
        selectAccount: (id: number) => act(async () => {
            updateAppState({ ...getAppState(), selected: id - 1 }, false);
            navigation.navigateAndReplaceHome();
        }),
        // Changes the stored connections of an account the way a disconnect or a second connect does
        connectTo: (id: number, app: 'none' | { client: string }) => act(async () => {
            const key = extensionKey(URL);
            setExtensions(`${address(id)}`, (all: any) => app === 'none' ? {} : all);
            if (app !== 'none') {
                setConnections(`${address(id)}`, (all: any) => ({ ...all, [key]: [...all[key], { type: 'remote', sessionKeyPair: { publicKey: `other-${id}`, secretKey: '' }, clientSessionId: app.client, replyItems: [] }] }));
            }
        }),
        removeAccount: (id: number) => act(async () => {
            const state = getAppState();
            updateAppState({ selected: 0, addresses: state.addresses.filter((_, index) => index !== id - 1) }, false);
        }),
        addRequest: (id: number, request: any) => act(async () => { updateRequestsOf(`${address(id)}`, (all: any[]) => [...all, request]); }),
        openRequest: async (id = '1') => {
            await act(async () => { updateRequests((all: any[]) => [...all, { method: 'signData', id, from: `client-${selected().publicKey[0]}`, params: [JSON.stringify({ type: 'text', text: id })] }]); });
            await act(async () => {
                const data = prepare(requests.find((request) => request.id === id));
                if (data) navigation.navigateTonConnectSign({ data });
            });
        },
        pressSign: () => act(async () => { void button('sign.action').action(); }),
        pressCancel: () => act(async () => { button('common.cancel').onPress(); }),
        closePad: () => act(async () => { findAll(app.container, 'CloseButton').pop()!.props.onPress(); }),
        // The last pad is the topmost one: the pad of the sheet, or the lock over it
        enterPin: async (pin = correctPin) => {
            await act(async () => {
                void Promise.resolve(pads().pop()!.props.onEntered(pin)).catch(() => { });
                await advanceClock(800);
            });
            await act(async () => { await advanceClock(100); });
        },
        retryFaceId: () => act(async () => { void pads().pop()!.props.onRetryBiometrics(); }),
        faceId: (result: 'succeed' | 'cancel', key?: number) => act(async () => { prompts[prompts.length - 1][result](key); await advanceClock(100); }),
        inactive: () => change('inactive'),
        background: () => change('background'),
        // Ends the native transition too: the lock shows its pad only after it
        active: async () => {
            await change('active');
            await act(async () => { findAll(app.container, 'Screen').filter((screen) => screen.props.onAppear).pop()!.props.onAppear(); });
        },
        receiveLink: (link: string) => act(async () => { require('../../../utils/CachedLinking').handleLinkReceived(link); }),
        openChangellyLink: (id: number) => act(async () => {
            const { resolveAndNavigateToChangellyOrder } = require('../../../utils/link-navigator/resolveAndNavigateToChangellyOrder');
            await resolveAndNavigateToChangellyOrder({ selectedTonAddress: selected().address, navigation, updateAppState, isTestnet: false, transactionId: 'order', address: address(id).toString(), ledgerContext: { wallets: [] } });
        }),
        openTransactionLink: (id: number) => act(async () => {
            const { resolveAndNavigateToTransaction } = require('../../../utils/link-navigator/resolveAndNavigateToTransaction');
            void resolveAndNavigateToTransaction({
                resolved: { type: 'tx', address: address(id).toString(), lt: '1', hash: 'h' }, isTestnet: false, selected: selected(), navigation, updateAppState,
                queryClient: { getQueryCache: () => ({ find: () => undefined, get: () => undefined, getAll: () => [] }), invalidateQueries: async () => { } }, loader: { show: () => () => { } }
            });
        }),
        goBack: () => act(async () => { navRef.goBack(); })
    };
}

const answers = () => sent.map(({ response, session }) => `${session} ${response.error ? 'rejection' : `signature for ${[A, B].find((id) => address(id).toRawString() === response.result.address)}`}`);
const MINUTE = 60 * 1000;

beforeEach(() => {
    resetDevice();
    store();
    biometrics = 'in-use';
    [prompts, sent, signedBy, opened].forEach((list) => { list.length = 0; });
    const { AppState, Platform } = require('react-native');
    AppState.currentState = 'active';
    Platform.OS = 'ios';
});
afterEach(async () => {
    await unmount?.();
    unmount = null;
    await closeApp();
});

describe('the account that signs', () => {
    it('is the one the request came to, and the request is then done', async () => {
        const app = await launch();
        await app.openRequest();
        await app.pressSign();
        expect(prompts.map(({ key }) => key)).toEqual([A]);
        await app.faceId('succeed');
        expect(signedBy).toEqual([A]);
        expect(answers()).toEqual(['session-1 signature for 1']);
        expect(sent[0]).toMatchObject({ to: 'client-1', response: { id: '1' } });
        expect(app.routes()).toEqual(['Home']);
        expect(app.requests()).toEqual([]);
    });

    it('stays the same when a link selects another one during Face ID', async () => {
        const app = await launch();
        await app.openRequest();
        await app.pressSign();
        await app.openChangellyLink(B);
        await app.goBack();
        expect(app.selected()).toBe(B);
        await app.faceId('succeed');
        expect(signedBy).toEqual([A]);
        expect(answers()).toEqual(['session-1 signature for 1']);
    });

    it('stays the same on the PIN pad and on a Face ID retry from it', async () => {
        const app = await launch();
        await app.openRequest();
        await app.pressSign();
        await app.faceId('cancel');
        await app.openChangellyLink(B);
        await app.goBack();
        await app.retryFaceId();
        await app.faceId('cancel');
        await app.enterPin();
        expect(prompts.map(({ key }) => key)).toEqual([A, A, A]);
        expect(answers()).toEqual(['session-1 signature for 1']);
    });

    it('does not sign with the key of another account, and Cancel still answers once', async () => {
        const app = await launch();
        await app.openRequest();
        await app.pressSign();
        await app.faceId('succeed', B);
        expect(signedBy).toEqual([]);
        expect(app.routes()).toEqual(['Home', 'TonConnectSign']);
        await app.pressCancel();
        expect(answers()).toEqual(['session-1 rejection']);
    });

    it('never signs a request whose sheet an account switch has closed', async () => {
        const app = await launch();
        await app.openRequest();
        await app.pressSign();
        await app.selectAccount(B);
        await app.faceId('succeed');
        expect(signedBy).toEqual([]);
        expect(answers()).toEqual(['session-1 rejection']);
        await app.openRequest('2');
        await app.pressSign();
        await app.faceId('succeed');
        expect(signedBy).toEqual([B]);
        expect(answers()).toEqual(['session-1 rejection', 'session-2 signature for 2']);
    });
});

describe('Face ID and the background', () => {
    it('signs once without a lock or a blur when Face ID only makes the app inactive', async () => {
        const app = await launch();
        await app.openRequest();
        await app.wait(11 * MINUTE);
        await app.pressSign();
        await app.inactive();
        expect(app.blurred()).toBe(false);
        await app.faceId('succeed');
        await app.active();
        expect(app.routes()).toEqual(['Home']);
        expect(answers()).toEqual(['session-1 signature for 1']);
        // The approval counts as an authentication: no lock on the next short trip
        await app.background();
        expect(app.blurred()).toBe(true);
        await app.active();
        expect(app.routes()).toEqual(['Home']);
    });

    it.each([
        ['background, active', ['background', 'active']],
        ['inactive, background, inactive, active', ['inactive', 'background', 'inactive', 'active']]
    ] as const)('keeps the approval, and the lock, through %s', async (_, states) => {
        const app = await launch();
        await app.openRequest();
        await app.pressSign();
        for (const state of states) {
            if (state === 'active') {
                await app.wait(11 * MINUTE);
            }
            await app[state]();
        }
        expect(app.routes()).toEqual(['Home', 'TonConnectSign', 'AppAuth']);
        await app.faceId('succeed');
        expect(answers()).toEqual(['session-1 signature for 1']);
        // The signature must not unlock the app
        expect(app.routes()).toEqual(['Home', 'TonConnectSign', 'AppAuth']);
        await app.background();
        await app.active();
        expect(app.routes()).toEqual(['Home', 'TonConnectSign', 'AppAuth']);
        await app.enterPin();
        expect(app.routes()).toEqual(['Home']);
        expect(answers()).toEqual(['session-1 signature for 1']);
        expect(app.requests()).toEqual([]);
    });

    it('asks for the PIN of the request after the lock when the system cancels Face ID', async () => {
        const app = await launch();
        await app.openRequest();
        await app.pressSign();
        await app.background();
        await app.faceId('cancel');
        await app.wait(11 * MINUTE);
        await app.active();
        await app.enterPin();
        // The PIN of the lock is not an approval
        expect(app.routes()).toEqual(['Home', 'TonConnectSign']);
        expect(signedBy).toEqual([]);
        expect(app.padShown()).toBe(true);
        await app.enterPin();
        expect(answers()).toEqual(['session-1 signature for 1']);
        expect(app.routes()).toEqual(['Home']);
    });
});

describe('the account of the request', () => {
    it('signs with the account of the request after a Changelly link has selected another one', async () => {
        const app = await launch();
        await app.openRequest();
        await app.openChangellyLink(B);
        await app.goBack();
        expect(app.routes()).toEqual(['Home', 'TonConnectSign']);
        expect(app.selected()).toBe(B);
        expect(app.walletLabels()).toContain(address(A).toString());
        await app.pressSign();
        await app.faceId('succeed');
        expect(answers()).toEqual(['session-1 signature for 1']);
    });

    it('signs with it when the lock has refused the reset of a transaction link', async () => {
        const app = await launch();
        await app.openRequest();
        await app.openTransactionLink(B);
        await app.background();
        stores.storage.set('lastAuthenticationAt', 0);
        await app.active();
        await app.wait(1100);
        expect(app.routes()).toEqual(['Home', 'TonConnectSign', 'AppAuth']);
        await app.enterPin();
        await app.pressSign();
        await app.faceId('succeed');
        expect(answers()).toEqual(['session-1 signature for 1']);
    });

    it('removes a rejected request from the account it came to', async () => {
        const app = await launch();
        await app.openRequest();
        await app.selectAccount(B);
        expect(answers()).toEqual(['session-1 rejection']);
        await app.selectAccount(A);
        expect(app.requests()).toEqual([]);
    });

    it('removes a signed request from the account it came to', async () => {
        const app = await launch();
        await app.openRequest();
        await app.pressSign();
        await app.openChangellyLink(B);
        await app.goBack();
        await app.faceId('succeed');
        expect(answers()).toEqual(['session-1 signature for 1']);
        await app.selectAccount(A);
        expect(app.requests()).toEqual([]);
    });
});

describe('a request whose owner is in doubt', () => {
    it.each(['before', 'during'])('is rejected once when the app was disconnected %s Face ID', async (moment) => {
        const app = await launch();
        await app.openRequest();
        if (moment === 'during') await app.pressSign();
        await app.connectTo(A, 'none');
        if (moment === 'before') await app.pressSign();
        else await app.faceId('succeed');
        expect(prompts.length).toBe(moment === 'before' ? 0 : 1);
        expect(signedBy).toEqual([]);
        expect(answers()).toEqual(['session-1 rejection']);
        expect(app.routes()).toEqual(['Home']);
    });

    it('is rejected once when its account was removed during Face ID', async () => {
        const app = await launch();
        await app.openRequest();
        await app.pressSign();
        await app.removeAccount(A);
        await app.faceId('succeed');
        expect(signedBy).toEqual([]);
        expect(answers()).toEqual(['session-1 rejection']);
    });

    it('is rejected once when another account has joined the same client session', async () => {
        const app = await launch();
        await app.openRequest();
        await app.connectTo(B, { client: 'client-1' });
        await app.pressSign();
        expect(prompts).toEqual([]);
        expect(answers()).toEqual(['session-1 rejection']);
    });

    it('is refused with a rejection, not unlocked, when the doubt appears under the lock', async () => {
        const app = await launch();
        await app.openRequest();
        await app.pressSign();
        await app.background();
        await app.wait(11 * MINUTE);
        await app.active();
        await app.connectTo(A, 'none');
        await app.faceId('succeed');
        expect(signedBy).toEqual([]);
        expect(app.routes()).toEqual(['Home', 'TonConnectSign', 'AppAuth']);
        await app.enterPin();
        expect(app.routes()).toEqual(['Home']);
        expect(answers()).toEqual(['session-1 rejection']);
    });
});

describe('closing a request', () => {
    it('leaves requests of other sessions and accounts alone, even with the same client session', async () => {
        const app = await launch();
        const params = [JSON.stringify({ type: 'text', text: 'x' })];
        await app.openRequest();
        await app.connectTo(B, { client: 'client-1' });
        await app.addRequest(B, { method: 'signData', id: '1', from: 'client-1', params });
        await app.addRequest(B, { method: 'signData', id: '2', from: 'client-2', params });
        await app.addRequest(A, { method: 'sendTransaction', id: '9', from: 'client-1', params: ['{}'] });
        expect(app.requests()).toEqual(['1', '9']);
        await app.pressCancel();
        expect(app.requests()).toEqual(['9']);
        await app.selectAccount(B);
        expect(app.requests()).toEqual(['1', '2']);
    });

    it('answers before the sheet opens when several accounts share the client session', async () => {
        const app = await launch();
        await app.connectTo(B, { client: 'client-1' });
        await app.openRequest();
        await app.wait(0);
        expect(app.routes()).toEqual(['Home']);
        expect(answers()).toEqual(['session-1 rejection']);
        expect(app.requests()).toEqual([]);
    });
});

describe('the background and the time', () => {
    it('blurs the app in the switcher after the PIN pad was closed', async () => {
        const app = await launch();
        await app.openRequest();
        await app.pressSign();
        await app.faceId('cancel');
        await app.closePad();
        await app.pressCancel();
        await app.background();
        expect(app.blurred()).toBe(true);
    });

    it('blurs it after the sheet was removed with the PIN pad open', async () => {
        const app = await launch();
        await app.openRequest();
        await app.pressSign();
        await app.faceId('cancel');
        await app.selectAccount(B);
        await app.background();
        expect(app.blurred()).toBe(true);
    });

    it('blurs the app behind the PIN pad, but not while its Face ID retry is up', async () => {
        const app = await launch();
        await app.openRequest();
        await app.pressSign();
        await app.faceId('cancel');
        await app.inactive();
        expect(app.blurred()).toBe(true);
        await app.active();
        await app.retryFaceId();
        await app.inactive();
        expect(app.blurred()).toBe(false);
        await app.faceId('cancel');
        await app.active();
        await app.background();
        expect(app.blurred()).toBe(true);
    });

    it('opens a link at once when there is no lock', async () => {
        const app = await launch();
        await app.receiveLink('https://tonhub.com/swap');
        expect(opened).toEqual(['swap']);
    });

    it('dates the signature by the approval, not by the first press', async () => {
        const app = await launch();
        await app.openRequest();
        await app.pressSign();
        await app.faceId('cancel');
        await app.wait(6 * MINUTE);
        await app.enterPin();
        expect(Date.now() / 1000 - sent[0].response.result.timestamp).toBeLessThan(5);
    });

    it.each([false, true])('keeps a link for later when a signature ends under the lock (nested home: %s)', async (nestedHome) => {
        const app = await launch({ nestedHome });
        await app.openRequest();
        await app.pressSign();
        await app.background();
        await app.wait(11 * MINUTE);
        await app.active();
        await app.faceId('succeed');
        await app.receiveLink('https://tonhub.com/swap');
        expect(opened).toEqual([]);
        await app.enterPin();
        expect(opened).toEqual(['swap']);
    });
});
