import { closeApp, correctPin, resetDevice } from '../../utils/testing/lockHarness';
import { act, forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import { Address, beginCell } from '@ton/core';
import { advanceClock } from '../../utils/testing/clock';
import { findAll, render } from '../../utils/testing/renderer';

// Transfers of a 'ton-x' app: which account pays, and what the page is told. With a payload they open the
// confirmation at once, without one the amount screen comes first.
// Real: AppFragment, AppComponent, the injected script, useInjectEngine, the domain keys, SimpleTransferFragment
// and its order, TransferFragment, TransferSingle, the account state, the Changelly link handler, the lock and
// native-stack.
// Replaced: the web view (the injected script runs against a plain window), storages, chain requests, native
// views and useKeysAuth. No wallet transaction is signed: the wallet contract is a stub

const kv = () => {
    const values = new Map<string, any>();
    const get = (key: string) => values.get(key);
    return { getBoolean: get, getString: get, getNumber: get, set: (key: string, value: any) => { values.set(key, value); }, delete: (key: string) => { values.delete(key); }, clearAll: () => values.clear() };
};
const stores = { storage: kv(), sharedStoragePersistence: kv(), storagePersistence: kv(), storageQuery: kv() };
const sent: { wallet: number, amount: number }[] = [];
const alerts: any[][] = [];
const auth: (() => void)[] = [];
const deliveries: (() => void)[] = [];
let holdAuth = false;
let network: 'up' | 'held' | 'down' = 'up';
let page: any;
let view: any;
const A = 1, B = 2;
const address = (id: number) => new Address(0, Buffer.alloc(32, id));
const URL = 'https://dapp.example/';
const actual = (path: string) => jest.doMock(path, () => jest.requireActual(path));

jest.doMock('../../storage/storage', () => stores);
jest.doMock('../../storage', () => ({ saveErrorLog: () => { } }));
actual('../../storage/appState');
jest.doMock('../../components/secure/AuthWalletKeys', () => ({
    updateLastAuthTimestamp: () => { },
    useKeysAuth: () => ({
        authenticate: async (style: any) => {
            const { getCurrentAddress } = require('../../storage/appState');
            const account = style?.selectedAccount ?? getCurrentAddress();
            if (holdAuth) await new Promise<void>((resolve) => { auth.push(resolve); });
            return { keyPair: { publicKey: account.publicKey, secretKey: account.publicKey } };
        }
    })
}));
jest.doMock('../../engine/contractFromPublicKey', () => ({
    walletConfigFromContract: () => ({ walletConfig: '', type: 'v5' }),
    contractFromPublicKey: (publicKey: Buffer) => ({
        address: address(publicKey[0]), init: null,
        createTransfer: ({ messages }: any) => beginCell().storeUint(publicKey[0], 8).storeUint(messages[0].info.value.coins, 32).endCell()
    })
}));
const client = {
    getLastBlock: async () => ({ last: { seqno: 1 } }),
    getAccount: async () => ({ account: { balance: { coins: '5000000000' }, state: { type: 'active' }, storageStat: null } }),
    sendMessage: async (boc: Buffer) => {
        if (network === 'down') throw Error('offline');
        if (network === 'held') await new Promise<void>((resolve) => { deliveries.push(resolve); });
        const { Cell, loadMessage } = require('@ton/core') as typeof import('@ton/core');
        const body = loadMessage(Cell.fromBoc(boc)[0].beginParse()).body.beginParse();
        sent.push({ wallet: body.loadUint(8), amount: body.loadUint(32) });
    }
};
jest.doMock('../../engine/clients', () => ({ queryClient: { getQueryCache: () => ({}) } }));
jest.doMock('../../engine/utils/getQueryData', () => ({ getQueryData: () => undefined }));
jest.doMock('../../engine/api/fetchConfig', () => ({ fetchConfig: async () => ({ wallets: { restrict_send: [], spam: [] } }) }));
jest.doMock('../../engine/api/fetchSeqno', () => ({ fetchSeqno: async () => 1 }));
jest.doMock('../../engine/accountWatcher', () => ({ getLastBlock: async () => 1 }));
jest.doMock('../../engine/metadata/fetchMetadata', () => ({ fetchMetadata: async () => ({ interfaces: [] }) }));
jest.doMock('../../utils/estimateFees', () => ({ estimateFees: () => 1n }));
jest.doMock('../../engine/getters/getAccountLite', () => ({ getAccountLite: () => ({ balance: 5000000000n }) }));
jest.doMock('../../engine/getters/getJettonMaster', () => ({ getJettonMaster: () => null }));
jest.doMock('../../engine/transactions/parseWalletTransaction', () => ({ parseBody: () => null }));
jest.doMock('../../engine/transactions/resolveOperation', () => ({ resolveOperation: () => ({ address: '' }) }));
jest.doMock('../../engine/transactions/parseMessageBody', () => ({ OperationType: {}, parseMessageBody: () => null }));
jest.doMock('../../engine/effects/onAccountTouched', () => ({ onAccountTouched: () => { } }));
jest.doMock('../../utils/gasless/updateTargetAmount', () => ({ getGaslessRecipientAmount: () => 5n }));
jest.doMock('react-native-gesture-handler', () => ({ ScrollView: 'ScrollView' }));
jest.doMock('../../engine/api/gasless/fetchGaslessEstimate', () => ({}));
jest.doMock('../../engine/api/changelly/fetchChangellyTransactionDetails', () => ({ fetchChangellyTransactionDetails: async () => ({ id: 'order' }) }));
jest.doMock('../../engine/hooks/dapps/useExtensions', () => ({}));
jest.doMock('../../engine/hooks/staking/useEthena', () => ({ useEthena: () => ({}) }));
jest.doMock('../../engine/hooks/useWalletVersion', () => ({ useWalletVersion: () => 'v5R1' }));
jest.doMock('../../engine/hooks/jettons/useGaslessConfig', () => ({ useGaslessConfig: () => ({}) }));
jest.doMock('../../engine/hooks/appstate/useWalletSettings', () => ({ useWalletSettings: () => [{}] }));
jest.doMock('../../engine/hooks/holders/useHoldersProfile', () => ({ useHoldersProfile: () => ({}) }));
jest.doMock('../../engine/hooks/contacts/useAddressBook', () => ({ useAddressBook: () => [{ contacts: {}, denyList: {} }] }));
jest.doMock('../../engine/AddressBookContext', () => ({ useAddressBookContext: () => ({ asContact: () => null }) }));
jest.doMock('../../engine/types', () => ({ WalletVersions: { v4R2: 'v4R2', v5R1: 'v5R1' }, TransactionType: { TON: 'ton' } }));
jest.doMock('../../engine/tonconnect', () => ({ getLastReturnStrategy: () => null, clearLastReturnStrategy: () => { } }));
jest.doMock('../../engine/state/pending', () => ({ PendingTransactionStatus: {}, ledgerOrderToPendingTransactionBody: () => null }));
jest.doMock('../../engine/hooks/appstate', () => ({ ...jest.requireActual('../../engine/hooks/appstate/useSelectedAccount'), useBiometricsState: () => null, useSetBiometricsState: () => () => { } }));
jest.doMock('../../engine/hooks', () => {
    const load = (path: string): any => jest.requireActual(`../../engine/hooks/${path}`);
    const { useSelectedAccount } = load('appstate/useSelectedAccount');
    const config = { rootDnsAddress: address(9).toString() };
    return {
        useSelectedAccount, useNetwork: () => ({ isTestnet: false }), useTheme: () => ({}), useClient4: () => client,
        useConfig: () => config, useBounceableWalletFormat: () => [true], useAccountLite: () => ({ balance: 5000000000n }),
        useDenyAddress: () => false, useIsSpamWallet: () => false, useJetton: () => null, useContact: () => null, useRegisterPending: () => () => { },
        useAddressFormatsHistory: () => ({ getAddressFormat: () => undefined, saveAddressFormat: () => { } }), useAppData: () => ({ title: 'dapp', color: '#000' }), useAppManifest: () => null, useServerConfig: () => ({}),
        usePrice: () => [null, 'USD'], useIsLedgerRoute: () => false, useSolanaSelectedAccount: () => 'none',
        useCurrentAddress: () => ({ isLedger: false }), useVerifyJetton: () => ({})
    };
});
jest.doMock('../../secure/KnownWallets', () => ({ useKnownWallets: () => ({}) }));
jest.doMock('../../analytics/mixpanel', () => ({ MixpanelEvent: {}, useTrackEvent: () => { }, trackEvent: () => { } }));
jest.doMock('../../analytics/appsflyer', () => ({ AppsFlyerEvent: {}, trackAppsFlyerEvent: () => { } }));
jest.doMock('../../analytics/maestra', () => ({ trackMaestraSent: () => { } }));
jest.doMock('../../modules/Minimizer', () => ({}));
jest.doMock('../../utils/copyText', () => ({}));
jest.doMock('../../utils/solana/address', () => ({ solanaAddressFromPublicKey: () => 'none', isSolanaAddress: () => false }));
jest.doMock('../../components/WebViewPreloaderContext', () => ({ useWebViewPreloader: () => ({ clearWebViewLocalStorage: () => { } }) }));
jest.doMock('../../components/toast/ToastProvider', () => ({ ToastDuration: {}, useToaster: () => ({ show: () => { }, push: () => { } }) }));
for (const name of ['ScreenHeader', 'RoundButton', 'WImage', 'ItemCollapsible', 'ItemGroup', 'PriceComponent', 'ItemDivider']) {
    jest.doMock(`../../components/${name}`, () => ({ [name]: name }));
}
jest.doMock('../../components/skeletons/TransferSkeleton', () => ({ TransferSkeleton: 'TransferSkeleton' }));
jest.doMock('../../components/address/AddressComponent', () => ({ AddressComponent: 'AddressComponent' }));
jest.doMock('../../components/ConnectedAppButton', () => ({}));
jest.doMock('../../components/ValueComponent', () => ({}));
jest.doMock('../../components/styles', () => ({ Typography: {} }));
jest.doMock('../secure/components/TransferSingleView', () => ({ TransferSingleView: 'TransferSingleView' }));
jest.doMock('@react-navigation/bottom-tabs', () => ({ useBottomTabBarHeight: () => 0 }));
jest.doMock('@assets/ic-alert.svg', () => 'Icon', { virtual: true });
jest.doMock('@assets/ic-ton-acc.svg', () => 'Icon', { virtual: true });
jest.doMock('@assets/ic-verified.png', () => 'Icon', { virtual: true });
jest.doMock('@assets/ic-info-round.png', () => 'Icon', { virtual: true });
jest.doMock('expo-application', () => ({}));
jest.doMock('expo-status-bar', () => ({ StatusBar: 'StatusBar', setStatusBarStyle: () => { } }));
jest.doMock('expo-image', () => ({ Image: 'Image' }));
jest.doMock('react-native-webview', () => ({
    __esModule: true,
    default: forwardRef((props: any, ref) => {
        const latest = useRef(props);
        latest.current = props;
        const load = () => {
            latest.current.onLoadStart?.({ nativeEvent: {} });
            const window: any = { ReactNativeWebView: { postMessage: (data: string) => latest.current.onMessage({ nativeEvent: { data } }) } };
            new Function('window', latest.current.injectedJavaScriptBeforeContentLoaded)(window);
            page = window['ton-x'];
            view = { reload: load, inject: (script: string) => new Function('window', script)(window) };
        };
        useImperativeHandle(ref, () => ({ injectJavaScript: (script: string) => view.inject(script) }));
        useEffect(load, []);
        return null;
    })
}));
jest.doMock('react-native-reanimated', () => ({ __esModule: true, default: { View: 'View' } }));
jest.doMock('react-native-context-menu-view', () => ({ __esModule: true, default: 'ContextMenu' }));
jest.doMock('../../../assets/ic_more.svg', () => 'Icon');
jest.doMock('@assets/ic-more.png', () => 'Icon', { virtual: true });
jest.doMock('../../utils/generateAppLink', () => ({}));
// The amount screen: its inputs and what only they need
jest.doMock('../secure/simpleTransfer/components', () => ({
    SimpleTransferLayout: ({ footerComponent }: any) => footerComponent, SimpleTransferFooter: 'SimpleTransferFooter',
    SimpleTransferAddress: 'View', SimpleTransferAmount: 'View', SimpleTransferComment: 'View', SimpleTransferFees: 'View', SimpleTransferHeader: 'View'
}));
jest.doMock('../secure/simpleTransfer/hooks/useEstimation', () => ({ useEstimation: () => null }));
jest.doMock('../solana/simpleTransfer/hooks/useSolanaSimpleTransfer', () => ({ useSolanaSimpleTransfer: () => ({}) }));
jest.doMock('../ledger/components/TransportContext', () => ({ useLedgerTransport: () => ({ wallets: [] }) }));
jest.doMock('../../engine/hooks/jettons/useJettonPayload', () => ({ useJettonPayload: () => ({}) }));
jest.doMock('../../engine/hooks/jettons/useExtraCurrency', () => ({ useExtraCurrency: () => null }));
jest.doMock('../../engine/hooks/holders/useHoldersAccountTrargets', () => ({ useHoldersAccountTrargets: () => [] }));
jest.doMock('../../engine/hooks/qrcode/useQRCodeHandler', () => ({ useQRCodeHandler: () => () => { } }));
jest.doMock('../../components/transfer/TransferHeader', () => ({ TransferHeader: 'View' }));
jest.doMock('../../components/transfer/SolanaTransferHeader', () => ({ SolanaTransferHeader: 'View' }));
// Like the real one, a new function for every selected account
jest.doMock('../../utils/link-navigator/useLinkNavigator', () => ({
    useLinkNavigator: () => {
        const selected = require('../../engine/hooks').useSelectedAccount();
        return useCallback(() => { }, [selected]);
    }
}));
jest.doMock('../../utils/url/resolveUrl', () => ({}));
jest.doMock('./components/protect/protectNavigation', () => ({  }));
Object.assign(require('react-native'), { ScrollView: 'ScrollView', Pressable: 'Pressable', ActivityIndicator: 'ActivityIndicator', Image: 'Image', Keyboard: { dismiss: () => { } }, Alert: { alert: (...args: any[]) => { alerts.push(args); } } });

type Kind = 'payload' | 'amount';
let unmount: (() => Promise<void>) | null = null;

async function launch() {
    const { NavigationContainer, createNavigationContainerRef } = require('@react-navigation/native') as typeof import('@react-navigation/native');
    const { createNativeStackNavigator } = require('@react-navigation/native-stack') as typeof import('@react-navigation/native-stack');
    const { RecoilRoot } = require('recoil') as typeof import('recoil');
    const { AppFragment } = require('./AppFragment');
    const { SimpleTransferFragment } = require('../secure/simpleTransfer/SimpleTransferFragment');
    const { TransferFragment } = require('../secure/transfer/TransferFragment');
    const { AppAuthFragment } = require('../AppAuthFragment');
    const { TypedNavigation } = require('../../utils/useTypedNavigation') as typeof import('../../utils/useTypedNavigation');
    const { useSetAppState } = require('../../engine/hooks/appstate/useSetAppState');
    const { getAppState, getCurrentAddress } = require('../../storage/appState') as typeof import('../../storage/appState');
    const { resolveAndNavigateToChangellyOrder } = require('../../utils/link-navigator/resolveAndNavigateToChangellyOrder');
    const Stack = createNativeStackNavigator<any>();
    const navRef = createNavigationContainerRef<any>();
    let updateAppState: any;
    let unbound: any;
    const { useInjectEngine } = require('./components/inject/useInjectEngine');
    const Home = () => {
        updateAppState = useSetAppState();
        unbound = useInjectEngine('dapp.example', 'dapp', false, URL, null);
        return null;
    };
    const Changelly = () => null;
    const app = await render(
        <RecoilRoot>
            <NavigationContainer ref={navRef}>
                <Stack.Navigator initialRouteName={'Home'}>
                    <Stack.Screen name={'Home'} component={Home} />
                    <Stack.Screen name={'App'} component={AppFragment} />
                    <Stack.Screen name={'ChangellyOrder'} component={Changelly} />
                    <Stack.Screen name={'AppAuth'} component={AppAuthFragment} options={{ presentation: 'fullScreenModal' }} />
                    <Stack.Screen name={'SimpleTransfer'} component={SimpleTransferFragment} options={{ presentation: 'modal' }} />
                    <Stack.Screen name={'Transfer'} component={TransferFragment} options={{ presentation: 'modal' }} />
                </Stack.Navigator>
            </NavigationContainer>
        </RecoilRoot>
    );
    unmount = app.unmount;
    const navigation = new TypedNavigation({ navigate: (to: any) => navRef.navigate(to), reset: (state: any) => navRef.reset(state) });
    const settle = () => act(async () => { await advanceClock(100); });
    const goBack = async () => { await act(async () => { navRef.goBack(); }); await settle(); };
    const openChangellyLink = async (id: number) => {
        await act(async () => { await resolveAndNavigateToChangellyOrder({ selectedTonAddress: getCurrentAddress().address, navigation, updateAppState, isTestnet: false, transactionId: 'order', address: address(id).toString(), ledgerContext: { wallets: [] } }); });
        await settle();
    };
    const openApp = async () => { await act(async () => { navRef.navigate('App', { url: URL }); }); await settle(); };
    await openApp();
    return {
        goBack, openApp, openChangellyLink,
        // Selects the account and returns to the page
        visitChangellyLink: async (id: number) => { await openChangellyLink(id); await goBack(); },
        // What the page asks for; the answers it gets are collected in the returned list
        send: async (amount: number, kind: Kind, to = 8) => {
            const answers: string[] = [];
            const payload = kind === 'payload' ? beginCell().endCell().toBoc().toString('base64') : null;
            await act(async () => {
                page.call('tx', { network: 'mainnet', to: address(to).toString(), value: `${amount}`, payload }, (answer: any) => { answers.push(answer.type === 'ok' ? answer.data.state : 'error'); });
            });
            await settle();
            return answers;
        },
        // The amount screen, when the transfer has one
        next: async () => {
            const footer = findAll(app.container, 'SimpleTransferFooter').pop();
            if (!footer) return;
            await act(async () => { void footer.props.doSend(); });
            await settle();
        },
        // 'Continue anyway' in the last alert
        answerAlert: async () => { await act(async () => { alerts.pop()![2][0].onPress(); }); await settle(); },
        openAmount: async (params: any) => { await act(async () => { navigation.navigateSimpleTransfer(params); }); await settle(); },
        sendUnbound: async () => {
            return unbound.execute({ name: 'tx', args: { network: 'mainnet', to: address(8).toString(), value: '10' } });
        },
        reload: () => act(async () => { view.reload(); }),
        confirm: async () => {
            const single = findAll(app.container, 'TransferSingleView').pop()!;
            const send = single.props.doSend;
            await act(async () => { void Promise.resolve(send()).catch(() => { }); });
            await settle();
        },
        finishAuth: async () => { await act(async () => { auth.splice(0).forEach((done) => done()); }); await settle(); },
        deliver: async () => { await act(async () => { deliveries.splice(0).forEach((done) => done()); }); await settle(); },
        wait: (ms: number) => act(async () => { await advanceClock(ms); }),
        lock: () => act(async () => { navRef.navigate('AppAuth'); }),
        enterPin: async () => { await act(async () => { await findAll(app.container, 'PasscodeInput').pop()!.props.onEntered(correctPin); }); await settle(); },
        // A link that the lock refuses to navigate still leaves its account selected
        selectUnderLock: (id: number) => act(async () => { updateAppState({ ...getAppState(), selected: id - 1 }, false); }),
        // As WalletItem and most links do
        selectAccount: async (id: number) => { await act(async () => { updateAppState({ ...getAppState(), selected: id - 1 }, false); navigation.navigateAndReplaceHome(); }); await settle(); },
        routes: () => navRef.getRootState().routes.map((route: any) => route.name)
    };
}

beforeEach(() => {
    resetDevice();
    Object.values(stores).forEach((one) => one.clearAll());
    [sent, alerts, auth, deliveries].forEach((list) => { list.length = 0; });
    network = 'up';
    holdAuth = false;
    const base64 = (size: number, id: number) => Buffer.alloc(size, id).toString('base64');
    stores.storage.set('app_state', JSON.stringify({
        version: 2, selected: 0,
        addresses: [A, B].map((id) => ({ version: 'v5R1', address: address(id).toString(), publicKey: base64(32, id), secretKeyEnc: base64(64, id), utilityKey: base64(32, id) }))
    }));
    for (const id of [A, B]) {
        stores.storagePersistence.set(`${address(id)}/domainKeys`, JSON.stringify({ 'dapp.example': { time: 0, signature: base64(64, id), secret: base64(32, id) } }));
    }
});
afterEach(async () => {
    await unmount?.();
    unmount = null;
    await closeApp();
});

describe.each<[string, Kind]>([['with a payload', 'payload'], ['through the amount screen', 'amount']])('a transfer of the page %s', (_, kind) => {
    const first = kind === 'amount' ? 'SimpleTransfer' : 'Transfer';

    it('stops when the page reloads during approval', async () => {
        holdAuth = true;
        const app = await launch();
        const answers = await app.send(10, kind);
        await app.next();
        await app.confirm();
        await app.reload();
        await app.finishAuth();
        expect(sent).toEqual([]);
        expect(answers).toEqual([]);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('control: is paid by the account of the page, which is told so once', async () => {
        const app = await launch();
        expect(page.config.address).toBe(address(A).toString());
        const answers = await app.send(10, kind);
        expect(app.routes()).toEqual(['Home', 'App', first]);
        await app.next();
        await app.confirm();
        expect(sent).toEqual([{ wallet: A, amount: 10 }]);
        expect(answers).toEqual(['sent']);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('control: is rejected when the user closes the first screen, and the page may ask again', async () => {
        const app = await launch();
        const before = await app.send(10, kind);
        await app.goBack();
        expect(before).toEqual(['rejected']);
        const after = await app.send(20, kind);
        await app.next();
        await app.confirm();
        expect(after).toEqual(['sent']);
        expect(sent).toEqual([{ wallet: A, amount: 20 }]);
    });

    it('cannot be sent after the page was told that it is rejected', async () => {
        const app = await launch();
        const answers = await app.send(10, kind);
        await app.next();
        await app.goBack();
        expect(answers).toEqual(['rejected']);
        if (app.routes().includes('SimpleTransfer')) {
            await app.next();
            await app.confirm();
        }
        expect(sent).toEqual([]);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('is not paid by B when a link selects B at the confirmation', async () => {
        const app = await launch();
        const answers = await app.send(10, kind);
        await app.next();
        await app.visitChangellyLink(B);
        await app.confirm();
        expect(sent).toEqual([]);
        expect(answers).toEqual(['rejected']);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('does not open when B was selected before the page asked', async () => {
        const app = await launch();
        await app.visitChangellyLink(B);
        const answers = await app.send(10, kind);
        expect(app.routes()).toEqual(['Home', 'App']);
        expect(answers).toEqual(['rejected']);
        // Back on A the same page works again
        await app.visitChangellyLink(A);
        const again = await app.send(10, kind);
        await app.next();
        await app.confirm();
        expect(sent).toEqual([{ wallet: A, amount: 10 }]);
        expect(again).toEqual(['sent']);
    });

    it('is not sent when B is selected during authentication', async () => {
        holdAuth = true;
        const app = await launch();
        const answers = await app.send(10, kind);
        await app.next();
        await app.confirm();
        await app.openChangellyLink(B);
        await app.finishAuth();
        expect(sent).toEqual([]);
        expect(answers).toEqual(['rejected']);
        await app.goBack();
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('is not sent when B was selected under the lock', async () => {
        holdAuth = true;
        const app = await launch();
        const answers = await app.send(10, kind);
        await app.next();
        await app.confirm();
        await app.lock();
        await app.selectUnderLock(B);
        await app.finishAuth();
        expect(app.routes().pop()).toBe('AppAuth');
        await app.enterPin();
        expect(sent).toEqual([]);
        expect(answers).toEqual(['rejected']);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('is not sent when it was closed during authentication', async () => {
        holdAuth = true;
        const app = await launch();
        const answers = await app.send(10, kind);
        await app.next();
        await app.confirm();
        await app.goBack();
        await app.finishAuth();
        expect(answers).toEqual(['rejected']);
        expect(sent).toEqual([]);
    });

    it('is sent once when it is confirmed twice', async () => {
        holdAuth = true;
        const app = await launch();
        const answers = await app.send(10, kind);
        await app.next();
        await app.confirm();
        await app.confirm();
        await app.finishAuth();
        expect(sent).toEqual([{ wallet: A, amount: 10 }]);
        expect(answers).toEqual(['sent']);
    });

    it('is not called rejected when it is closed on the way to the network', async () => {
        network = 'held';
        const app = await launch();
        const answers = await app.send(10, kind);
        await app.next();
        await app.confirm();
        while (app.routes().length > 2) await app.goBack();
        expect(answers).toEqual([]);
        await app.deliver();
        expect(sent).toEqual([{ wallet: A, amount: 10 }]);
        expect(answers).toEqual(['sent']);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('is answered with an error when the network never answers', async () => {
        network = 'down';
        const app = await launch();
        const answers = await app.send(10, kind);
        await app.next();
        await app.confirm();
        await app.wait(120 * 1000);
        while (app.routes().length > 2) await app.goBack();
        expect(answers).toEqual(['error']);
    });

    it('gives way to a second one, and each gets its own answer', async () => {
        const app = await launch();
        const before = await app.send(10, kind);
        const after = await app.send(20, kind);
        await app.next();
        await app.confirm();
        expect(sent).toEqual([{ wallet: A, amount: 20 }]);
        expect([before, after]).toEqual([['rejected'], ['sent']]);
    });

    it('does not answer a request of the page that was loaded after it', async () => {
        network = 'held';
        const app = await launch();
        await app.send(10, kind);
        await app.next();
        await app.confirm();
        while (app.routes().length > 2) await app.goBack();
        await app.reload();
        const after = await app.send(20, kind);
        await app.deliver();
        expect(sent).toEqual([{ wallet: A, amount: 10 }]);
        expect(after).toEqual([]);
    });
});

describe('the amount screen', () => {
    it('closes before confirmation when the requesting page has reloaded', async () => {
        const app = await launch();
        const answers = await app.send(10, 'amount');
        await app.reload();
        await app.next();
        expect(sent).toEqual([]);
        expect(answers).toEqual([]);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('refuses to go on when a link has selected B over it', async () => {
        const app = await launch();
        const answers = await app.send(10, 'amount');
        await app.visitChangellyLink(B);
        await app.next();
        expect(answers).toEqual(['rejected']);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('opens no confirmation when it was closed while it was asking', async () => {
        const app = await launch();
        // It asks before a transfer to the same account
        const answers = await app.send(10, 'amount', A);
        await app.next();
        expect(alerts.length).toBe(1);
        await app.goBack();
        await app.answerAlert();
        expect(answers).toEqual(['rejected']);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('opens no confirmation when B was selected while it was asking', async () => {
        const app = await launch();
        const answers = await app.send(10, 'amount', A);
        await app.next();
        await app.selectUnderLock(B);
        await app.answerAlert();
        expect(answers).toEqual(['rejected']);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('leaves the lock alone when it was asking under it', async () => {
        const app = await launch();
        // It asks before a transfer to the same account
        const answers = await app.send(10, 'amount', A);
        await app.next();
        await app.lock();
        await app.answerAlert();
        expect(app.routes().pop()).toBe('AppAuth');
        expect(answers).toEqual([]);
        await app.enterPin();
        expect(app.routes()).toEqual(['Home', 'App', 'Transfer']);
        await app.goBack();
        expect(answers).toEqual(['rejected']);
    });

    it('leaves a transfer without a request as it was', async () => {
        const app = await launch();
        const callback = jest.fn();
        await app.openAmount({ target: address(8).toString(), amount: 10n, callback, back: 1 });
        await app.next();
        expect(app.routes()).toEqual(['Home', 'App', 'SimpleTransfer', 'Transfer']);
        await app.goBack();
        expect(app.routes()).toEqual(['Home', 'App', 'SimpleTransfer']);
        await app.next();
        await app.confirm();
        expect(sent).toEqual([{ wallet: A, amount: 10 }]);
        expect(callback.mock.calls.map(([ok]) => ok)).toEqual([false, true, false, false]);
        expect(app.routes()).toEqual(['Home', 'App']);
    });
});

describe('a page loaded again after a switch', () => {
    it.each([['a', true], ['no', false]])('keeps its account and its key when B has %s key for it', async (_, hasKey) => {
        if (!hasKey) stores.storagePersistence.delete(`${address(B)}/domainKeys`);
        const app = await launch();
        const { subkey } = page.config;
        await app.visitChangellyLink(B);
        await app.reload();
        expect(page.config.address).toBe(address(A).toString());
        expect(page.config.publicKey).toBe(Buffer.alloc(32, A).toString('base64'));
        expect(page.config.subkey).toEqual(subkey);
        // The proof of the address is signed for A too
        const { beginCell, safeSignVerify } = require('@ton/core') as typeof import('@ton/core');
        const { config } = page;
        const proof = beginCell().storeCoins(1).storeAddress(address(A)).storeUint(config.time, 32)
            .storeRef(beginCell().storeBuffer(Buffer.from('dapp.example')).endCell()).endCell();
        expect(safeSignVerify(proof, Buffer.from(config.signature, 'base64'), Buffer.from(config.subkey.publicKey, 'base64'))).toBe(true);
    });
});

it('a page opened after a switch works for the new account', async () => {
    const app = await launch();
    await app.selectAccount(B);
    await app.openApp();
    expect(page.config.address).toBe(address(B).toString());
    const answers = await app.send(10, 'amount');
    await app.next();
    await app.confirm();
    expect(sent).toEqual([{ wallet: B, amount: 10 }]);
    expect(answers).toEqual(['sent']);
});

it('an engine that does not know the account of its page opens no transfer', async () => {
    const app = await launch();
    const answers = await app.sendUnbound();
    expect(answers).toEqual({ type: 'error', message: 'Unknown account of the page' });
    expect(app.routes()).toEqual(['Home', 'App']);
});
