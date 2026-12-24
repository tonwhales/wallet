import { closeApp, correctPin, resetDevice } from '../../utils/testing/lockHarness';
import { act, forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import { Address, beginCell } from '@ton/core';
import { advanceClock } from '../../utils/testing/clock';
import { findAll, render } from '../../utils/testing/renderer';

// Transfers of a page on the legacy 'tonhub-bridge' (DeDust): which account pays, and what the page is told.
// Real: DedustFragment, DAppWebView, the injected script, useTonhubBridgeEngine, TransferFragment,
// TransferSingle, TransferBatch, the account state, the Changelly link handler, the lock and native-stack.
// Replaced: the web view (the injected script runs against a plain window), storages, chain requests, native
// views and useKeysAuth. Nothing is signed: the wallet contract is a stub

const kv = () => {
    const values = new Map<string, any>();
    const get = (key: string) => values.get(key);
    return { getBoolean: get, getString: get, getNumber: get, set: (key: string, value: any) => { values.set(key, value); }, delete: (key: string) => { values.delete(key); }, clearAll: () => values.clear() };
};
const stores = { storage: kv(), sharedStoragePersistence: kv(), storagePersistence: kv(), storageQuery: kv() };
const sent: { wallet: number, amount: number }[] = [];
const auth: (() => void)[] = [];
const deliveries: (() => void)[] = [];
let holdAuth = false;
let network: 'up' | 'held' | 'down' = 'up';
let page: any;
let view: any;
const A = 1, B = 2;
const address = (id: number) => new Address(0, Buffer.alloc(32, id));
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
        useAddressFormatsHistory: () => ({ getAddressFormat: () => undefined }), useAppData: () => null, useAppManifest: () => null, useServerConfig: () => ({}),
        usePrice: () => [null, 'USD'], useSupport: () => ({})
    };
});
jest.doMock('../../secure/KnownWallets', () => ({ useKnownWallets: () => ({}) }));
jest.doMock('../../analytics/mixpanel', () => ({ MixpanelEvent: {}, useTrackScreen: () => { }, trackEvent: () => { } }));
jest.doMock('../../analytics/appsflyer', () => ({ AppsFlyerEvent: {}, trackAppsFlyerEvent: () => { } }));
jest.doMock('../../analytics/maestra', () => ({ trackMaestraSent: () => { } }));
jest.doMock('../../modules/Minimizer', () => ({}));
jest.doMock('../../utils/copyText', () => ({}));
jest.doMock('../../utils/solana/address', () => ({ solanaAddressFromPublicKey: () => 'none' }));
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
jest.doMock('expo-status-bar', () => ({ StatusBar: 'StatusBar' }));
jest.doMock('expo-image', () => ({ Image: 'Image' }));
jest.doMock('react-native-webview', () => ({
    __esModule: true,
    default: forwardRef((props: any, ref) => {
        const latest = useRef(props);
        latest.current = props;
        const load = () => {
            latest.current.onLoadStart?.({ nativeEvent: { url: latest.current.source.uri } });
            const window: any = { ReactNativeWebView: { postMessage: (data: string) => latest.current.onMessage({ nativeEvent: { data } }) } };
            new Function('window', latest.current.injectedJavaScriptBeforeContentLoaded)(window);
            page = window['tonhub-bridge'];
            view = { url: latest.current.source.uri, reload: load, inject: (script: string) => new Function('window', script)(window) };
        };
        useImperativeHandle(ref, () => ({ injectJavaScript: (script: string) => view.inject(script), reload: load }));
        useEffect(load, []);
        return null;
    })
}));
jest.doMock('react-native-reanimated', () => ({ __esModule: true, default: { View: 'View' }, FadeInDown: { duration: () => { } }, FadeOutDown: { duration: () => { } } }));
jest.doMock('react-native-device-info', () => ({ __esModule: true, default: { getPowerStateSync: () => ({}) } }));
jest.doMock('../../components/webview/WebViewErrorComponent', () => ({}));
jest.doMock('../../components/webview/utils/processWebViewMessage', () => ({ processWebViewMessage: () => false }));
jest.doMock('../../components/webview/utils/checkLocalStorageScript', () => ({}));
jest.doMock('../../components/DappMainButton', () => ({ reduceMainButton: () => (state: any) => state }));
jest.doMock('../../components/skeletons/SwapSkeleton', () => ({ SwapSkeleton: 'SwapSkeleton' }));
jest.doMock('../../components/ConfirmLegal', () => ({}));
jest.doMock('../../engine/api/holders/fetchUserState', () => ({ holdersUrl: () => 'https://holders.example' }));
jest.doMock('../../engine/hooks/banners/useHiddenBanners', () => ({ useMarkBannerHidden: () => () => { } }));
jest.doMock('../../engine/hooks/webView/useLocalStorageStatus', () => ({ useLocalStorageStatus: () => [null, () => { }] }));
jest.doMock('../../engine/tonconnect/config', () => ({ getPlatform: () => 'iphone' }));
jest.doMock('../../utils/openWithInApp', () => ({}));
jest.doMock('../../utils/usePushPermissions', () => ({ usePushPermissions: () => [null] }));
// Like the real one, a new function for every selected account
jest.doMock('../../utils/link-navigator/useLinkNavigator', () => ({
    useLinkNavigator: () => {
        const selected = require('../../engine/hooks').useSelectedAccount();
        return useCallback(() => { }, [selected]);
    }
}));
jest.doMock('../../utils/url/resolveUrl', () => ({}));
jest.doMock('../apps/components/protect/protectNavigation', () => ({ isAllowedDomain: () => false }));
jest.doMock('i18next', () => ({ __esModule: true, default: { language: 'en' } }));
jest.doMock('@assets/known/ic-dedust.png', () => 'Icon', { virtual: true });
Object.assign(require('react-native'), { ScrollView: 'ScrollView', Pressable: 'Pressable', KeyboardAvoidingView: 'KeyboardAvoidingView' });

let unmount: (() => Promise<void>) | null = null;

async function launch() {
    const { NavigationContainer, createNavigationContainerRef } = require('@react-navigation/native') as typeof import('@react-navigation/native');
    const { createNativeStackNavigator } = require('@react-navigation/native-stack') as typeof import('@react-navigation/native-stack');
    const { RecoilRoot } = require('recoil') as typeof import('recoil');
    const { DedustFragment } = require('./DedustFragment');
    const { TransferFragment } = require('../secure/transfer/TransferFragment');
    const { AppAuthFragment } = require('../AppAuthFragment');
    const { TypedNavigation } = require('../../utils/useTypedNavigation') as typeof import('../../utils/useTypedNavigation');
    const { useSetAppState } = require('../../engine/hooks/appstate/useSetAppState');
    const { getAppState, getCurrentAddress } = require('../../storage/appState') as typeof import('../../storage/appState');
    const { resolveAndNavigateToChangellyOrder } = require('../../utils/link-navigator/resolveAndNavigateToChangellyOrder');
    const Stack = createNativeStackNavigator<any>();
    const navRef = createNavigationContainerRef<any>();
    let updateAppState: any;
    const Home = () => { updateAppState = useSetAppState(); return null; };
    const Changelly = () => null;
    const app = await render(
        <RecoilRoot>
            <NavigationContainer ref={navRef}>
                <Stack.Navigator initialRouteName={'Home'}>
                    <Stack.Screen name={'Home'} component={Home} />
                    <Stack.Screen name={'Dedust'} component={DedustFragment} options={{ presentation: 'modal' }} />
                    <Stack.Screen name={'ChangellyOrder'} component={Changelly} />
                    <Stack.Screen name={'AppAuth'} component={AppAuthFragment} options={{ presentation: 'fullScreenModal' }} />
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
    const openDedust = async () => { await act(async () => { navRef.navigate('Dedust'); }); await settle(); };
    await openDedust();
    return {
        goBack, openDedust, openChangellyLink,
        // Selects the account and returns to the page
        visitChangellyLink: async (id: number) => { await openChangellyLink(id); await goBack(); },
        // What the page asks for; the answers it gets are collected in the returned list
        send: async (amounts: number[]) => {
            const answers: string[] = [];
            const messages = amounts.map((amount) => ({ address: address(8).toString(), amount: `${amount}` }));
            await act(async () => { page.call('send', { valid_until: 0, messages }, (answer: any) => { answers.push(answer.type === 'success' ? 'sent' : `error ${answer.error.code}`); }); });
            await settle();
            return answers;
        },
        reload: () => act(async () => { view.reload(); }),
        confirm: async () => {
            const [single] = findAll(app.container, 'TransferSingleView').filter(({ props }) => props.doSend);
            const send = single ? single.props.doSend : findAll(app.container, 'RoundButton')[0].props.action;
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
    [sent, auth, deliveries].forEach((list) => { list.length = 0; });
    network = 'up';
    holdAuth = false;
    stores.sharedStoragePersistence.set('skipLegalDeDust', true);
    const base64 = (size: number, id: number) => Buffer.alloc(size, id).toString('base64');
    stores.storage.set('app_state', JSON.stringify({
        version: 2, selected: 0,
        addresses: [A, B].map((id) => ({ version: 'v5R1', address: address(id).toString(), publicKey: base64(32, id), secretKeyEnc: base64(64, id), utilityKey: base64(32, id) }))
    }));
});
afterEach(async () => {
    await unmount?.();
    unmount = null;
    await closeApp();
});

describe.each([['single', [10]], ['batch', [10, 11]]])('a %s transfer of the page', (_, order) => {
    it('control: is paid by the account of the page, which is told so once', async () => {
        const app = await launch();
        expect(page.wallet.address).toBe(address(A).toString());
        const answers = await app.send(order);
        expect(app.routes()).toEqual(['Home', 'Dedust', 'Transfer']);
        await app.confirm();
        expect(sent).toEqual([{ wallet: A, amount: 10 }]);
        expect(answers).toEqual(['sent']);
        expect(app.routes()).toEqual(['Home', 'Dedust']);
    });

    it('control: is rejected when the user closes it, and the page may ask again', async () => {
        const app = await launch();
        const first = await app.send(order);
        await app.goBack();
        expect(first).toEqual(['error 300']);
        const second = await app.send(order);
        await app.confirm();
        expect(second).toEqual(['sent']);
        expect(sent).toEqual([{ wallet: A, amount: 10 }]);
    });

    it('is not paid by B when a link selects B while it is open', async () => {
        const app = await launch();
        const answers = await app.send(order);
        await app.visitChangellyLink(B);
        await app.confirm();
        expect(sent).toEqual([]);
        expect(answers).toEqual(['error 300']);
        expect(app.routes()).toEqual(['Home', 'Dedust']);
    });

    it('is not paid by B when B was selected before the page asked', async () => {
        const app = await launch();
        await app.visitChangellyLink(B);
        const answers = await app.send(order);
        // Shown for B, the transfer could be confirmed
        const opened = app.routes().includes('Transfer');
        if (opened) await app.confirm();
        expect(sent).toEqual([]);
        expect(answers).toEqual(['error 300']);
        expect(opened).toBe(false);
        expect(app.routes()).toEqual(['Home', 'Dedust']);
        // Back on A the same page works again
        await app.visitChangellyLink(A);
        const again = await app.send(order);
        await app.confirm();
        expect(sent).toEqual([{ wallet: A, amount: 10 }]);
        expect(again).toEqual(['sent']);
    });

    it('is not sent when B is selected during authentication', async () => {
        holdAuth = true;
        const app = await launch();
        const answers = await app.send(order);
        await app.confirm();
        await app.openChangellyLink(B);
        await app.finishAuth();
        expect(sent).toEqual([]);
        expect(answers).toEqual(['error 300']);
        expect(app.routes()).toEqual(['Home', 'Dedust', 'Transfer', 'ChangellyOrder']);
        await app.goBack();
        expect(app.routes()).toEqual(['Home', 'Dedust']);
    });

    it('is not sent when B was selected under the lock', async () => {
        holdAuth = true;
        const app = await launch();
        const answers = await app.send(order);
        await app.confirm();
        await app.lock();
        await app.selectUnderLock(B);
        await app.finishAuth();
        expect(app.routes()).toEqual(['Home', 'Dedust', 'Transfer', 'AppAuth']);
        await app.enterPin();
        expect(sent).toEqual([]);
        expect(answers).toEqual(['error 300']);
        expect(app.routes()).toEqual(['Home', 'Dedust']);
    });

    it('is not sent when it was closed during authentication', async () => {
        holdAuth = true;
        const app = await launch();
        const answers = await app.send(order);
        await app.confirm();
        await app.goBack();
        await app.finishAuth();
        expect(answers).toEqual(['error 300']);
        expect(sent).toEqual([]);
    });

    it('is not sent when the switch has closed the page during authentication', async () => {
        holdAuth = true;
        const app = await launch();
        await app.send(order);
        await app.confirm();
        await app.selectAccount(B);
        await app.finishAuth();
        expect(sent).toEqual([]);
        expect(app.routes()).toEqual(['Home']);
    });

    it('is sent once when it is confirmed twice', async () => {
        holdAuth = true;
        const app = await launch();
        const answers = await app.send(order);
        await app.confirm();
        await app.confirm();
        await app.finishAuth();
        expect(sent).toEqual([{ wallet: A, amount: 10 }]);
        expect(answers).toEqual(['sent']);
    });

    it('is not called rejected when it is closed on the way to the network', async () => {
        network = 'held';
        const app = await launch();
        const answers = await app.send(order);
        await app.confirm();
        await app.goBack();
        expect(answers).toEqual([]);
        await app.deliver();
        expect(sent).toEqual([{ wallet: A, amount: 10 }]);
        expect(answers).toEqual(['sent']);
        expect(app.routes()).toEqual(['Home', 'Dedust']);
    });

    it('is answered as unknown when the network never answers', async () => {
        network = 'down';
        const app = await launch();
        const answers = await app.send(order);
        await app.confirm();
        await app.wait(120 * 1000);
        if (app.routes().includes('Transfer')) await app.goBack();
        expect(answers).toEqual(['error 100']);
    });
});

describe('two transfers of one page', () => {
    it('shows and sends the last one, and rejects the first', async () => {
        const app = await launch();
        const first = await app.send([10]);
        const second = await app.send([20]);
        await app.confirm();
        expect(sent).toEqual([{ wallet: A, amount: 20 }]);
        expect([first, second]).toEqual([['error 300'], ['sent']]);
    });

    it('answers each with its own outcome when the first is on the way to the network', async () => {
        network = 'held';
        const app = await launch();
        const first = await app.send([10]);
        await app.confirm();
        const second = await app.send([20]);
        await app.deliver();
        expect(app.routes()).toEqual(['Home', 'Dedust', 'Transfer']);
        await app.goBack();
        expect(sent).toEqual([{ wallet: A, amount: 10 }]);
        expect([first, second]).toEqual([['sent'], ['error 300']]);
    });
});

describe('an answer that comes after the page was loaded again', () => {
    it.each([false, true])('stops approval after the originating document reloads (auth pending %s)', async (pending) => {
        holdAuth = pending;
        const app = await launch();
        const before = await app.send([10]);
        if (pending) await app.confirm();
        await app.reload();
        if (pending) await app.finishAuth();
        else await app.confirm();
        expect(sent).toEqual([]);
        expect(before).toEqual([]);
    });

    it('is not taken for the answer to a request of the new page', async () => {
        network = 'held';
        const app = await launch();
        const before = await app.send([10]);
        await app.confirm();
        await app.goBack();
        await app.reload();
        const after = await app.send([20]);
        await app.deliver();
        expect(sent).toEqual([{ wallet: A, amount: 10 }]);
        expect(before).toEqual([]);
        expect(after).toEqual([]);
        await app.confirm();
        await app.deliver();
        expect(sent).toEqual([{ wallet: A, amount: 10 }, { wallet: A, amount: 20 }]);
        expect(after).toEqual(['sent']);
    });

    it('is not taken for it either when the old transfer is still open', async () => {
        const app = await launch();
        await app.send([10]);
        await app.reload();
        const after = await app.send([20]);
        expect(after).toEqual([]);
        await app.confirm();
        expect(sent).toEqual([{ wallet: A, amount: 20 }]);
        expect(after).toEqual(['sent']);
    });
});

it('a page loaded again after a switch gets one account in its address and its wallet', async () => {
    const app = await launch();
    await app.visitChangellyLink(B);
    await app.reload();
    expect(decodeURIComponent(new URL(view.url).searchParams.get('address')!)).toBe(address(A).toString());
    expect(page.wallet.address).toBe(address(A).toString());
});

it('a page opened after a switch works for the new account', async () => {
    const app = await launch();
    await app.selectAccount(B);
    await app.openDedust();
    expect(page.wallet.address).toBe(address(B).toString());
    const answers = await app.send([10]);
    await app.confirm();
    expect(sent).toEqual([{ wallet: B, amount: 10 }]);
    expect(answers).toEqual(['sent']);
});
