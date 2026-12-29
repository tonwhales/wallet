import { closeApp, correctPin, device, resetDevice } from '../utils/testing/lockHarness';
import { Address, beginCell } from '@ton/core';
import { advanceClock } from '../utils/testing/clock';
import { act } from 'react';
import { findAll, render } from '../utils/testing/renderer';

// A link that waits for the PIN, and what is left of it after the wallet is erased.
// Real: the lock screen, native-stack, both logout hooks, CachedLinking, the link subscription,
// resolveUrl, Welcome, DogsInvite, resolveOnboarding and the Recoil lock setting.
// Replaced on top of lockHarness: storages, native modules and the screens a link opens

// doMock is not hoisted, so these replace what lockHarness has set
const kv = () => {
    const values = new Map<string, any>();
    const get = (key: string) => values.get(key);
    return { getAllKeys: () => [...values.keys()], getBoolean: get, getString: get, getNumber: get, set: (key: string, value: any) => { values.set(key, value); }, delete: (key: string) => { values.delete(key); }, clearAll: () => values.clear() };
};
const statuses = jest.fn();
const explore = jest.fn();
const sheet = jest.fn((_: any, action: typeof device.action) => { device.action = action; });
jest.doMock('@expo/react-native-action-sheet', () => ({ useActionSheet: () => ({ showActionSheetWithOptions: sheet }) }));
jest.doMock('../utils/solana/openSolanaPayment', () => ({ openSolanaPayment: explore }));
jest.doMock('../engine/hooks/solana/useSolanaClient', () => ({ rpcEndpoint: (testnet: boolean) => testnet ? 'dev' : 'main' }));
jest.doMock('@solana/web3.js', () => ({ Connection: class {
    constructor(private network: string) {}
    getSignatureStatuses(ids: string[], config: unknown) { return statuses(this.network, ids, config); }
} }));
jest.doMock('@assets/ic-backup.png', () => 1, { virtual: true });
const stores = { storage: kv(), sharedStoragePersistence: kv(), storagePersistence: kv() };
const A = { address: new Address(0, Buffer.alloc(32, 1)), publicKey: Buffer.alloc(32, 1) };
const B = { address: new Address(0, Buffer.alloc(32, 2)), publicKey: Buffer.alloc(32, 2) };
const WALLET = { address: { toString: () => 'A', equals: () => true } };
const wallet = { state: { addresses: [WALLET] as any[], selected: 0 } };
const setWallet = (state: typeof wallet.state) => { wallet.state = state; };
const opened: string[] = [];

const actual = (path: string) => jest.doMock(path, () => jest.requireActual(path));
actual('../engine/hooks/accounts/useLogoutAndReset');
actual('../engine/state/lockAppWithAuthState');
actual('./resolveOnboarding');
actual('../utils/CachedLinking');
jest.doMock('../storage/storage', () => stores);
jest.doMock('../storage', () => ({ saveErrorLog: () => { } }));
jest.doMock('../storage/holders', () => ({ deleteHoldersToken: () => { } }));
jest.doMock('../storage/appState', () => ({
    getAppState: () => wallet.state, getCurrentAddress: () => wallet.state.addresses[0],
    getLedgerSelected: () => null, isAddressSecured: () => true, canUpgradeAppState: () => false
}));
jest.doMock('../storage/secureStorage', () => ({
    BiometricsState: { InUse: 'in-use', NotSet: 'not-set' }, PasscodeState: { Set: 'set', NotSet: 'not-set' },
    getPasscodeState: () => 'set', getPasscodeLength: () => 6, loadKeyStorageType: () => 'secure-store'
}));
const setters = {
    useBiometricsState: () => null, useSetBiometricsState: () => () => { }, useSetPasscodeState: () => () => { },
    useSetAppState: () => setWallet
};
jest.doMock('../engine/hooks/appstate', () => setters);
jest.doMock('../engine/hooks/appstate/useSetAppState', () => setters);
jest.doMock('../engine/hooks/appstate/useSetBiometricsState', () => setters);
jest.doMock('../engine/hooks/appstate/useSetPasscodeState', () => setters);
jest.doMock('../engine/hooks/network', () => ({ useNetwork: () => ({ isTestnet: false }) }));
jest.doMock('../engine/hooks/holders', () => ({ useClearHolders: () => () => { } }));
jest.doMock('../engine/clients', () => ({ queryClient: { cancelQueries: () => { }, invalidateQueries: () => { } } }));
jest.doMock('../engine/state/domainKeys', () => ({ clearDomainKeysState: () => { } }));
const setReturnStrategy = jest.fn();
jest.doMock('../engine/tonconnect', () => ({ setLastReturnStrategy: setReturnStrategy }));
jest.doMock('../engine/types', () => ({ isMaestraPushDataIOS: () => false }));
jest.doMock('../analytics/mixpanel', () => ({ MixpanelEvent: {}, trackEvent: () => { }, mixpanelReset: () => { }, mixpanelFlush: () => { } }));
jest.doMock('../components/WebViewPreloaderContext', () => ({ useWebViewPreloader: () => ({ clearWebViewLocalStorage: () => { } }) }));
jest.doMock('./ledger/components/TransportContext', () => ({ useLedgerTransport: () => ({ reset: () => { } }) }));
jest.doMock('../components/secure/AuthWalletKeys', () => ({
    useKeysAuth: () => ({ authenticate }),
    updateLastAuthTimestamp: () => stores.storage.set('lastAuth', Date.now()), getLastAuthTimestamp: () => stores.storage.getNumber('lastAuth')
}));
jest.doMock('../utils/link-navigator/useLinkNavigator', () => ({ useLinkNavigator: () => (link: any) => { opened.push(link.invitationId ?? link.type); } }));
jest.doMock('./secure/dapps/TonConnectAuthenticateFragment', () => ({ TonConnectAuthType: { Link: 'link' } }));
jest.doMock('../systemFragment', () => ({ systemFragment: (component: any) => component }));
jest.doMock('../components/RoundButton', () => ({ RoundButton: 'RoundButton' }));
jest.doMock('../components/slider/WelcomeSlider', () => ({ WelcomeSlider: 'WelcomeSlider' }));
jest.doMock('../components/styles', () => ({ Typography: {} }));
jest.doMock('expo-notifications', () => ({ addNotificationResponseReceivedListener: () => { }, getLastNotificationResponseAsync: async () => null }));
jest.doMock('expo-splash-screen', () => ({ hideAsync: () => { } }));
jest.doMock('expo-status-bar', () => ({ StatusBar: 'StatusBar' }));
jest.doMock('expo-image', () => ({ Image: 'Image' }));
jest.doMock('expo-linear-gradient', () => ({ LinearGradient: 'LinearGradient' }));
jest.doMock('@shopify/react-native-skia', () => ({ Canvas: 'Canvas', RadialGradient: 'RadialGradient', Rect: 'Rect', vec: () => ({}) }));
jest.doMock('@assets/banners/dogs-card-banner.webp', () => 1, { virtual: true });
Object.assign(require('react-native'), { NativeModules: { WebViewCacheModule: { clearCache: () => { } } }, useWindowDimensions: () => ({ width: 400, height: 800 }) });

// Exercise DeleteAccount through its actual action sheet, polling and cleanup.
const seq = (value: bigint) => ({ exitCode: 0, result: [{ type: 'int', value }] });
const runMethod = jest.fn(async () => seq(0n));
const body = beginCell().storeUint(42, 8).endCell();
const createTransfer = jest.fn(() => body);
const proof = {
    lt: 9n, hash: () => Buffer.alloc(32), endStatus: 'non-existing',
    inMessage: { info: { type: 'external-in', dest: A.address }, body },
    description: { type: 'generic', aborted: false, destroyed: true, actionPhase: { success: true } }
};
const latest = jest.fn(async () => ({ last: { seqno: sendMessage.mock.calls.length ? 2 : 1 } }));
const history = jest.fn(async () => [{ tx: proof }]);
const sendMessage = jest.fn(async () => ({ status: 1 }));
const authenticate = jest.fn(async () => ({ keyPair: { publicKey: A.publicKey } }));
jest.doMock('../engine/hooks', () => ({
    useTheme: () => ({}), useNetwork: () => ({ isTestnet: false }), useSupport: () => ({}), useWalletName: () => ({}),
    useSelectedAccount: () => wallet.state.addresses[wallet.state.selected], useAccountLite: () => ({ balance: 1n }),
    useClient4: () => ({ sendMessage, runMethod, getAccountTransactions: history,
        getBlock: async () => ({ shards: [{ transactions: [
            { account: A.address.toString(), lt: '9', hash: proof.hash().toString('base64') }
        ] }] }), getLastBlock: latest,
        getAccount: async () => ({ account: { balance: { coins: '1' }, state: { type: 'active' } } }) })
}));
jest.doMock('../engine/hooks/useWalletVersion', () => ({ useWalletVersion: () => 'v4R2' }));
jest.doMock('../engine/hooks/jettons/useSpecialJetton', () => ({ useSpecialJetton: () => null }));
jest.doMock('../engine/accountWatcher', () => ({ getLastBlock: async () => sendMessage.mock.calls.length ? 2 : 1 }));
jest.doMock('../engine/api/fetchNfts', () => ({ fetchNfts: async () => ({ items: [] }) }));
actual('../engine/api/fetchSeqno');
jest.doMock('../engine/contractFromPublicKey', () => ({ contractFromPublicKey: () => ({
    address: A.address, createTransfer
}) }));
for (const name of ['ATextInput', 'LoadingIndicator', 'ScreenHeader', 'ItemButton']) {
    jest.doMock(`../components/${name}`, () => ({ [name]: name }));
}
for (const icon of ['alert-red', 'delete-red', 'check-recipient', 'support']) {
    jest.doMock(`../../assets/ic-${icon}.svg`, () => 'Icon', { virtual: true });
}
jest.doMock('react-native-reanimated', () => ({ View: 'View' }));
Object.assign(require('react-native'), { Keyboard: { dismiss: () => {} }, KeyboardAvoidingView: 'View' });

const WALLET_LINK = 'https://tonhub.com/swap';
const DOGS_LINK = 'https://tonhub.com/holders/i/dogs';
const links = require('../utils/CachedLinking') as typeof import('../utils/CachedLinking');
let unmount: (() => Promise<void>) | null = null;

async function launch(initial: string) {
    const { NavigationContainer, createNavigationContainerRef } = require('@react-navigation/native') as typeof import('@react-navigation/native');
    const { createNativeStackNavigator } = require('@react-navigation/native-stack') as typeof import('@react-navigation/native-stack');
    const { RecoilRoot } = require('recoil') as typeof import('recoil');
    const { AppAuthFragment } = require('./AppAuthFragment');
    const { LogoutFragment } = require('./LogoutFragment');
    const { DeleteAccountFragment } = require('./DeleteAccountFragment');
    const { WelcomeFragment } = require('./onboarding/WelcomeFragment');
    const { DogsInviteFragment } = require('./holders/DogsInviteFragment');
    const { useLinksSubscription } = require('../engine/hooks/appstate/useLinksSubscription');
    const { useDeleteCurrentAccount } = require('../engine/hooks/appstate/useDeleteCurrentAccount');
    const { useLockAppWithAuthState } = require('../engine/hooks/settings/useLockAppWithAuthState');
    const Stack = createNativeStackNavigator<any>();
    const navRef = createNavigationContainerRef<any>();
    let deleteAccount = () => { };
    let lockSetting: [boolean, (value: boolean) => void];
    const Home = () => { useLinksSubscription(); deleteAccount = useDeleteCurrentAccount(); return null; };
    const Busy = ({ navigation }: any) => {
        const { useEffect } = require('react') as typeof import('react');
        useEffect(() => navigation.addListener('beforeRemove', (e: any) => e.preventDefault()), [navigation]);
        return null;
    };
    const Setting = () => { lockSetting = useLockAppWithAuthState(); return null; };

    const app = await render(
        <RecoilRoot>
            <Setting />
            <NavigationContainer ref={navRef}>
                <Stack.Navigator initialRouteName={initial}>
                    <Stack.Screen name={'Home'} component={Home} />
                    <Stack.Screen name={'Logout'} component={LogoutFragment} />
                    <Stack.Screen name={'DeleteAccount'} component={DeleteAccountFragment} />
                    <Stack.Screen name={'Busy'} component={Busy} />
                    <Stack.Screen name={'Welcome'} component={WelcomeFragment} />
                    <Stack.Screen name={'DogsInvite'} component={DogsInviteFragment} />
                    <Stack.Screen name={'AppStartAuth'} component={AppAuthFragment} />
                    <Stack.Screen name={'AppAuth'} component={AppAuthFragment} options={{ presentation: 'fullScreenModal' }} />
                </Stack.Navigator>
            </NavigationContainer>
        </RecoilRoot>
    );
    unmount = app.unmount;
    const pinPad = () => findAll(app.container, 'PasscodeInput').pop()!;
    return {
        requestRemoval: (logout = false) => act(async () => {
            const title = logout ? 'settings.disconnectWalletWithName' : 'settings.deleteWalletWithName';
            findAll(app.container, 'RoundButton').find(b => b.props.title === title)!.props.onPress();
        }),
        confirm: (index = 1) => act(async () => {
            findAll(app.container, 'RoundButton').find(b => b.props.title === 'settings.deleteWalletWithName')!.props.onPress();
            device.action!(index);
        }),
        wrongPin: () => act(async () => { await pinPad().props.onEntered('000000').catch(() => {}); }),
        routes: () => navRef.getRootState().routes.map((route: any) => route.name),
        lockSetting: () => lockSetting[0],
        turnLockOn: () => act(async () => { lockSetting[1](true); }),
        navigate: (name: string) => act(async () => { navRef.navigate(name); }),
        receive: (link: string) => act(async () => { links.handleLinkReceived(link); }),
        enterPin: () => act(async () => { await pinPad().props.onEntered(correctPin); }),
        // Offered after five wrong PINs
        forgetPin: async () => {
            for (let i = 0; i < 5; i++) {
                await act(async () => { await pinPad().props.onEntered('000000').catch(() => { }); });
            }
            await act(async () => { pinPad().props.onLogoutAndReset(); });
            await act(async () => { device.action!(1); });
        },
        deleteAccount: () => act(async () => { deleteAccount(); }),
        pressContinue: () => act(async () => { findAll(app.container, 'RoundButton').find((b) => b.props.title === 'common.continue')!.props.onPress(); }),
        // As WalletSecurePasscodeComponent does when a wallet is created or imported
        createWallet: () => act(async () => {
            wallet.state = { addresses: [WALLET], selected: 0 };
            navRef.reset({ index: 0, routes: [{ name: 'Home' }] });
        })
    };
}

beforeEach(() => {
    resetDevice();
    Object.values(stores).forEach((store) => store.clearAll());
    wallet.state = { addresses: [WALLET], selected: 0 };
    links.CachedLinking.setListener(() => null)();
    opened.length = 0;
});
afterEach(async () => {
    await unmount?.();
    unmount = null;
    await closeApp();
});

async function locked(route: string) {
    const app = await launch(route === 'AppAuth' ? 'Home' : route);
    await app.turnLockOn();
    if (route === 'AppAuth') {
        await app.navigate('AppAuth');
    }
    return app;
}

describe.each(['AppAuth', 'AppStartAuth'])('a link waiting for the PIN on %s', (route) => {
    it('opens once after the PIN', async () => {
        const app = await locked(route);
        await app.receive(WALLET_LINK);
        expect(opened).toEqual([]);
        await app.enterPin();
        expect(app.routes()).toEqual(['Home']);
        expect(opened).toEqual(['swap']);
        expect(links.CachedLinking.getLastLink()).toBeNull();
    });

    it('is not opened in the next wallet after the reset', async () => {
        const app = await locked(route);
        await app.receive(WALLET_LINK);
        await app.forgetPin();
        expect(app.routes()).toEqual(['Welcome']);
        await app.createWallet();
        expect(opened).toEqual([]);
    });

    it('keeps the dogs invitation: shown once, then opened in the new wallet', async () => {
        const app = await locked(route);
        await app.receive(DOGS_LINK);
        await app.forgetPin();
        expect(app.routes()).toEqual(['Welcome', 'DogsInvite']);
        await app.pressContinue();
        expect(app.routes()).toEqual(['Welcome']);
        await app.createWallet();
        expect(opened).toEqual(['dogs']);
        expect(stores.storage.getBoolean('dogsRef')).toBe(true);
        expect(links.CachedLinking.getLastLink()).toBeNull();
    });
});

describe('the reset', () => {
    it('keeps the link and the wallet when another screen refuses to close', async () => {
        const app = await launch('Home');
        await app.turnLockOn();
        await app.navigate('Busy');
        await app.navigate('AppAuth');
        await app.receive(WALLET_LINK);
        await app.forgetPin();
        expect(app.routes()).toEqual(['Home', 'Busy', 'AppAuth']);
        expect(device.alerts).toBe(1);
        expect(wallet.state.addresses).toHaveLength(1);
        expect(links.CachedLinking.getLastLink()).toBe(WALLET_LINK);
    });

    it('discards the pending link without applying a return strategy during reset', async () => {
        const app = await locked('AppAuth');
        await app.receive('https://tonhub.com/ton-connect?ret=back');
        setReturnStrategy.mockClear();
        await app.forgetPin();
        expect(setReturnStrategy).not.toHaveBeenCalled();
        expect(links.CachedLinking.getLastLink()).toBeNull();
    });

    it('leaves the lock setting off both in memory and on disk', async () => {
        const app = await locked('AppAuth');
        expect(app.lockSetting()).toBe(true);
        await app.forgetPin();
        const { getLockAppWithAuthState } = require('../engine/state/lockAppWithAuthState');
        expect([app.lockSetting(), getLockAppWithAuthState()]).toEqual([false, false]);
    });

    it('does not drop a link received afterwards, before the next wallet exists', async () => {
        const app = await locked('AppAuth');
        await app.forgetPin();
        await app.receive(WALLET_LINK);
        await app.createWallet();
        expect(opened).toEqual(['swap']);
    });
});

describe('deleting the last account from settings', () => {
    it('does not open its waiting link in the next wallet', async () => {
        const app = await launch('Home');
        await app.turnLockOn();
        await app.receive(WALLET_LINK);
        await app.deleteAccount();
        expect(links.CachedLinking.getLastLink()).toBeNull();
        expect(app.routes()).toEqual(['Welcome']);
        await app.createWallet();
        expect(opened).toEqual([]);
    });
});

describe('the dogs invitation without a wallet', () => {
    it('is shown once, and Continue leads to Welcome', async () => {
        wallet.state = { addresses: [], selected: -1 };
        links.handleLinkReceived(DOGS_LINK);
        const app = await launch('Welcome');
        expect(app.routes()).toEqual(['Welcome', 'DogsInvite']);
        await app.pressContinue();
        expect(app.routes()).toEqual(['Welcome']);
        await app.createWallet();
        expect(opened).toEqual(['dogs']);
    });
});

describe('DeleteAccount completion', () => {
    async function start(two = false, exitCode = 0) {
        authenticate.mockClear();
        sendMessage.mockReset().mockResolvedValue({ status: 1 });
        createTransfer.mockClear();
        latest.mockClear();
        history.mockReset().mockResolvedValue([{ tx: proof }]);
        runMethod.mockReset().mockResolvedValueOnce(seq(7n))
            .mockResolvedValueOnce(exitCode ? { exitCode, result: [] } : seq(0n))
            .mockImplementation(() => new Promise(() => {}));
        wallet.state = { addresses: two ? [A, B] : [A], selected: 0 };
        const app = await launch('Home');
        await app.turnLockOn();
        await app.navigate('DeleteAccount');
        return app;
    }
    const finish = () => act(async () => { await advanceClock(2100); });

    const tick = (ms: number) => act(async () => { await advanceClock(ms); });
    const rejection = { response: { status: 406 } };
    const warning = jest.spyOn(require('react-native').Alert, 'alert');
    beforeEach(() => { warning.mockClear(); });

    const receipt = (signature = 'first', network = 'main') => {
        stores.storage.set('solana.payments.v1.' + network + '.previous', JSON.stringify([{
            signature, intent: 'rent', time: 100, blockhash: 'block', lastValidBlockHeight: 88, state: 'checking'
        }]));
    };
    const choose = (index: number) => act(async () => { device.action!(index); });
    beforeEach(() => {
        sheet.mockClear();
        explore.mockClear();
        statuses.mockReset().mockResolvedValue({ value: [null] });
    });

    it.each([false, true])('warns before signing or erasing, supports cancel and explorer, logout %s', async logout => {
        const app = await start();
        if (logout) await app.navigate('Logout');
        receipt('unknown', 'dev');
        await app.requestRemoval(logout);
        expect(statuses).toHaveBeenCalledWith('dev', ['unknown'], { searchTransactionHistory: true });
        expect(sheet.mock.calls[0][0]).toMatchObject({
            message: expect.stringContaining('solana.wipeWarning'),
            options: ['common.cancel', 'solana.viewPayment', 'solana.removeAnyway'], destructiveButtonIndex: 2
        });
        await choose(0);
        await app.requestRemoval(logout);
        await choose(1);
        expect(explore).toHaveBeenCalledWith('unknown', true);
        expect(authenticate).not.toHaveBeenCalled();
        expect(wallet.state.addresses).toEqual([A]);
        await app.requestRemoval(logout);
        await choose(2);
        await finish();
        expect(sendMessage).toHaveBeenCalledTimes(logout ? 0 : 1);
        expect(app.routes()).toEqual(['Welcome']);
        expect(stores.storage.getString('solana.payments.v1.dev.previous')).toBeUndefined();
    });

    it('does not warn or run a network check when another wallet remains', async () => {
        const app = await start(true);
        receipt();
        await app.confirm();
        await finish();
        expect(statuses).not.toHaveBeenCalled();
        expect(wallet.state.addresses).toEqual([B]);
        expect(stores.storage.getString('solana.payments.v1.main.previous')).toContain('checking');
    });

    it('rechecks both networks and skips the warning only after finalization', async () => {
        const app = await start();
        receipt();
        receipt('second', 'dev');
        statuses.mockResolvedValue({ value: [{ confirmationStatus: 'finalized', err: null }] });
        await app.requestRemoval();
        expect(statuses).toHaveBeenCalledTimes(2);
        expect(sheet.mock.calls[0][0].message).toBe('deleteAccount.confirm.message');
        expect(stores.storage.getString('solana.payments.v1.main.previous')).toContain('sent');
        await choose(0);
    });

    it('allows offline logout after a bounded wait, ignoring late replies', async () => {
        const app = await start();
        await app.navigate('Logout');
        receipt();
        let reply!: (result: unknown) => void;
        statuses.mockImplementation(() => new Promise(resolve => { reply = resolve; }));
        await app.requestRemoval(true);
        await app.requestRemoval(true);
        expect(statuses).toHaveBeenCalledTimes(1);
        expect(sheet).not.toHaveBeenCalled();
        await tick(3100);
        await choose(2);
        await act(async () => { reply({ value: [{ confirmationStatus: 'finalized', err: null }] }); });
        expect(app.routes()).toEqual(['Welcome']);
        expect(stores.storage.getString('solana.payments.v1.main.previous')).toBeUndefined();
    });

    it('never presents the payment sheet over the lock screen', async () => {
        const app = await start();
        receipt();
        statuses.mockImplementation(() => new Promise(() => {}));
        await app.requestRemoval();
        await app.navigate('AppAuth');
        await tick(3100);
        expect(sheet).not.toHaveBeenCalled();
        expect(authenticate).not.toHaveBeenCalled();
        await app.forgetPin();
        expect(app.routes()).toEqual(['Welcome']);
        expect(sheet.mock.calls[0][0].message).toBe('confirm.logout.message\n\nsolana.wipeWarning');
        expect(statuses).toHaveBeenCalledTimes(1);
    });

    it.each(['nothing pending', 'pending on testnet', 'unreadable journal'])('resets from the lock screen at once with %s', async mode => {
        const app = await start();
        if (mode === 'pending on testnet') receipt('first', 'dev');
        const keys = jest.spyOn(stores.storage, 'getAllKeys');
        if (mode === 'unreadable journal') keys.mockImplementation(() => { throw Error('storage'); });
        await app.navigate('AppAuth');
        await app.forgetPin();
        keys.mockRestore();
        expect(app.routes()).toEqual(['Welcome']);
        expect(sheet).toHaveBeenCalledTimes(1);
        expect(sheet.mock.calls[0][0]).toMatchObject({
            message: 'confirm.logout.message' + (mode === 'nothing pending' ? '' : '\n\nsolana.wipeWarning'),
            options: ['common.cancel', 'deleteAccount.logOutAndDelete']
        });
        expect(statuses).not.toHaveBeenCalled();
    });

    it('lets the user inspect each unresolved transfer after an RPC error', async () => {
        const app = await start();
        receipt();
        receipt('second', 'dev');
        statuses.mockRejectedValue(Error('offline'));
        await app.requestRemoval();
        await choose(1);
        expect(sheet.mock.calls[1][0].options).toEqual(['common.cancel', 'first…', 'second…']);
        await choose(2);
        expect(explore).toHaveBeenCalledWith('second', true);
        expect(authenticate).not.toHaveBeenCalled();
    });

    it('discards a logout confirmation after the selection changes', async () => {
        const app = await start();
        await app.navigate('Logout');
        receipt();
        await app.requestRemoval(true);
        wallet.state.addresses = [B];
        await choose(2);
        expect(wallet.state.addresses).toEqual([B]);
        expect(stores.storage.getString('solana.payments.v1.main.previous')).toContain('checking');
    });

    it('retains the unresolved receipt if TON deletion fails after the override', async () => {
        const app = await start();
        receipt();
        sendMessage.mockRejectedValueOnce(rejection);
        await app.requestRemoval();
        await choose(2);
        await finish();
        expect(sendMessage).toHaveBeenCalledTimes(1);
        expect(wallet.state.addresses).toEqual([A]);
        expect(stores.storage.getString('solana.payments.v1.main.previous')).toContain('checking');
    });

    it('warns on a damaged journal without opening an invalid explorer URL', async () => {
        const app = await start();
        stores.storage.set('solana.payments.v1.main.previous', '{');
        await app.requestRemoval();
        expect(sheet.mock.calls[0][0].options).toEqual(['common.cancel', 'solana.removeAnyway']);
        await choose(0);
        expect(sendMessage).not.toHaveBeenCalled();
    });

    it.each(['sheet', 'sign', 'cleanup'])('does not erase a new payment arriving during %s', async stage => {
        const app = await start();
        await app.requestRemoval();
        if (stage === 'sheet') receipt();
        if (stage === 'sign') authenticate.mockImplementationOnce(async () => {
            receipt();
            return { keyPair: { publicKey: A.publicKey } };
        });
        await choose(1);
        if (stage === 'cleanup') receipt();
        await finish();
        expect(sendMessage).toHaveBeenCalledTimes(stage === 'cleanup' ? 1 : 0);
        expect(stores.storage.getString('solana.payments.v1.main.previous')).toContain('checking');
        expect(wallet.state.addresses).toEqual([A]);
        expect(warning).toHaveBeenCalledWith('solana.checkingPayment', 'solana.wipeWarning');
    });

    it('stops on final rejection without signing twice', async () => {
        const app = await start();
        sendMessage.mockRejectedValueOnce(rejection);
        await app.confirm();
        await tick(120000);
        expect(sendMessage).toHaveBeenCalledTimes(1);
        expect(authenticate).toHaveBeenCalledTimes(1);
        expect(createTransfer).toHaveBeenCalledTimes(1);
        expect(warning).toHaveBeenCalledWith('transfer.error.gaslessFailed');
        expect(wallet.state.addresses).toEqual([A]);
    });

    it('never retries authorization when reading the signing block fails', async () => {
        const app = await start();
        latest.mockResolvedValueOnce({ last: { seqno: 1 } }).mockRejectedValueOnce(Error('offline'));
        await app.confirm();
        await tick(65000);
        expect(authenticate).toHaveBeenCalledTimes(1);
        expect(sendMessage).not.toHaveBeenCalled();
        expect(wallet.state.addresses).toEqual([A]);
    });

    it('keeps an ambiguous result after a lost response followed by 406', async () => {
        const app = await start();
        sendMessage.mockRejectedValueOnce(Error('offline')).mockRejectedValueOnce(rejection);
        await app.confirm();
        await tick(65000);
        expect(sendMessage).toHaveBeenCalledTimes(2);
        expect(warning).toHaveBeenCalledWith('transfer.error.statusUnknown');
        expect(wallet.state.addresses).toEqual([A]);
    });

    it('stops retries on a non-success status', async () => {
        const app = await start();
        sendMessage.mockResolvedValueOnce({ status: 0 });
        await app.confirm();
        await tick(65000);
        expect(sendMessage).toHaveBeenCalledTimes(1);
        expect(warning).toHaveBeenCalledWith('transfer.error.statusUnknown');
        expect(wallet.state.addresses).toEqual([A]);
    });

    it('holds a timeout warning behind AppAuth and ignores late proof', async () => {
        const app = await start();
        let complete!: () => void;
        history.mockImplementationOnce(() => new Promise(resolve => {
            complete = () => resolve([{ tx: proof }]);
        }));
        await app.confirm();
        await app.navigate('AppAuth');
        await tick(60001);
        await act(async () => complete());
        await app.wrongPin();
        expect(warning).not.toHaveBeenCalled();
        await app.enterPin();
        await tick(4000);
        expect(warning).toHaveBeenCalledTimes(1);
        expect(warning).toHaveBeenCalledWith('transfer.error.statusUnknown');
        expect(wallet.state.addresses).toEqual([A]);
    });

    it('accepts proof before deadline and waits for normal unlock even after deadline', async () => {
        const app = await start();
        let complete!: () => void;
        history.mockImplementationOnce(() => new Promise(resolve => {
            complete = () => resolve([{ tx: proof }]);
        }));
        await app.confirm();
        await app.navigate('AppAuth');
        await tick(59900);
        await act(async () => complete());
        await tick(30100);
        expect(wallet.state.addresses).toEqual([A]);
        await app.enterPin();
        expect(wallet.state.addresses).toEqual([]);
        expect(warning).not.toHaveBeenCalled();
        expect(sendMessage).toHaveBeenCalledTimes(1);
    });

    it.each(['hang', 'slow', 'retry'])('shares one deadline across dispatch and confirmation %s', async mode => {
        const app = await start();
        sendMessage.mockImplementationOnce(() => new Promise((resolve, reject) => {
            if (mode === 'slow') setTimeout(() => resolve({ status: 1 }), 55000);
            if (mode === 'retry') setTimeout(() => reject(Error('offline')), 59000);
        }));
        history.mockImplementationOnce(() => new Promise(() => {}));
        await app.confirm();
        await tick(59999);
        expect(warning).not.toHaveBeenCalled();
        await tick(1);
        expect(warning).toHaveBeenCalledWith('transfer.error.statusUnknown');
        await tick(5000);
        expect(sendMessage).toHaveBeenCalledTimes(1);
        expect(wallet.state.addresses).toEqual([A]);
    });

    it('waits for a new block instead of polling the same counter', async () => {
        const app = await start();
        for (let i = 0; i < 3; i++) latest.mockResolvedValueOnce({ last: { seqno: 1 } });
        await app.confirm();
        await act(async () => { await advanceClock(1900); });
        expect(runMethod).toHaveBeenCalledTimes(1);
        expect(history).not.toHaveBeenCalled();
        await act(async () => { await advanceClock(2200); });
        expect(wallet.state.addresses).toEqual([]);
        expect(sendMessage).toHaveBeenCalledTimes(1);
    });

    it('rechecks missing history without resubmitting', async () => {
        const app = await start();
        history.mockResolvedValueOnce([]);
        runMethod.mockResolvedValueOnce(seq(0n));
        await app.confirm();
        await finish();
        expect(wallet.state.addresses).toEqual([A]);
        await finish();
        expect(wallet.state.addresses).toEqual([]);
        expect(sendMessage).toHaveBeenCalledTimes(1);
    });

    it('ignores a delayed response for a different selection', async () => {
        const app = await start(true);
        history.mockImplementationOnce(async () => {
            wallet.state.selected = 1;
            return [{ tx: proof }];
        });
        await app.confirm();
        await finish();
        expect(wallet.state.addresses).toEqual([A, B]);
        expect(wallet.state.selected).toBe(1);
    });

    it.each([-13, 2, 11, 32, 0])('keeps keys without evidence, exit %i', async exitCode => {
        const app = await start(false, exitCode);
        history.mockResolvedValueOnce([]);
        await app.confirm();
        await finish();
        expect(runMethod).toHaveBeenNthCalledWith(2, 2, A.address, 'seqno');
        expect(sendMessage).toHaveBeenCalledTimes(1);
        expect(wallet.state.addresses).toEqual([A]);
    });

    it.each([
        { inMessage: { ...proof.inMessage, body: beginCell().endCell() } },
        { description: { ...proof.description, aborted: true } },
        { endStatus: 'active' }, { lt: 8n }
    ])('rejects unrelated or unsuccessful transactions %#', async change => {
        const app = await start();
        history.mockResolvedValueOnce([{ tx: { ...proof, ...change } }]);
        await app.confirm();
        await finish();
        expect(history).toHaveBeenCalledTimes(1);
        expect(wallet.state.addresses).toEqual([A]);
    });

    it.each([false, true])('stops before signing after auth, unmount %s', async dismiss => {
        const app = await start(true);
        let resume!: () => void;
        runMethod.mockReset().mockImplementationOnce(() => new Promise(resolve => {
            resume = () => resolve(seq(7n));
        }));
        await app.confirm();
        if (dismiss) await act(async () => { device.pressBack!(); });
        else wallet.state.selected = 1;
        await act(async () => { resume(); });
        expect(authenticate).toHaveBeenCalledTimes(1);
        expect(sendMessage).not.toHaveBeenCalled();
        expect(createTransfer).not.toHaveBeenCalled();
    });

    it.each([false, true])('waits for a valid PIN, second account %s', async two => {
        const app = await start(two);
        await app.confirm();
        await app.navigate('AppAuth');
        await finish();
        await app.wrongPin();
        expect(app.routes()).toEqual(['Home', 'DeleteAccount', 'AppAuth']);
        expect(wallet.state.addresses[0]).toBe(A);
        await app.enterPin();
        expect(app.routes()).toEqual([two ? 'Home' : 'Welcome']);
        expect(wallet.state.addresses).toEqual(two ? [B] : []);
        expect(authenticate).toHaveBeenCalledTimes(1);
        expect(sendMessage).toHaveBeenCalledTimes(1);
    });

    it.each([false, true])('finishes normally unlocked, second account %s', async two => {
        const app = await start(two);
        await app.confirm();
        await finish();
        expect(app.routes()).toEqual([two ? 'Home' : 'Welcome']);
        expect(wallet.state.addresses).toEqual(two ? [B] : []);
    });

    it.each([0, 1])('cancels at the sheet or authentication (%i)', async index => {
        const app = await start();
        if (index) authenticate.mockRejectedValueOnce(Error('cancelled'));
        await app.confirm(index);
        await finish();
        expect(sendMessage).not.toHaveBeenCalled();
        expect(wallet.state.addresses).toEqual([A]);
    });

    it('does not clean up after the screen was dismissed', async () => {
        const app = await start();
        await app.confirm();
        await act(async () => { device.pressBack!(); });
        expect(app.routes()).toEqual(['Home']);
        await finish();
        expect(wallet.state.addresses).toEqual([A]);
    });

    it('aborts before sending if selection changes during authorization', async () => {
        const app = await start(true);
        authenticate.mockImplementationOnce(async () => {
            wallet.state.selected = 1;
            return { keyPair: { publicKey: A.publicKey } };
        });
        await app.confirm();
        await finish();
        expect(sendMessage).not.toHaveBeenCalled();
        expect(wallet.state.addresses).toEqual([A, B]);
    });


    it.each(['dismiss', 'switch', 'stay'])('checks the original account before retry after %s', async mode => {
        const app = await start(true);
        sendMessage.mockRejectedValueOnce(new Error('offline'));
        await app.confirm();
        expect(sendMessage).toHaveBeenCalledTimes(1);
        if (mode === 'dismiss') {
            await act(async () => { device.pressBack!(); });
            expect(app.routes()).toEqual(['Home']);
        } else if (mode === 'switch') {
            wallet.state.selected = 1;
        }
        await act(async () => { await advanceClock(8100); });
        expect(sendMessage).toHaveBeenCalledTimes(mode === 'stay' ? 2 : 1);
        if (mode !== 'stay') expect(wallet.state.addresses).toEqual([A, B]);
    });

    it('ignores repeated confirmation', async () => {
        const app = await start(true);
        await app.confirm();
        await act(async () => { device.action!(1); });
        await finish();
        expect(sendMessage).toHaveBeenCalledTimes(1);
        expect(wallet.state.addresses).toEqual([B]);
    });

    it.each([1, -1])('aborts if the selected account changed or vanished (%i)', async selected => {
        const app = await start(true);
        await app.confirm();
        await app.navigate('AppAuth');
        await finish();
        wallet.state.selected = selected;
        await app.enterPin();
        expect(wallet.state.addresses).toEqual([A, B]);
        expect(app.routes()).toEqual(['Home']);
        expect(sendMessage).toHaveBeenCalledTimes(1);
    });
});
