import { closeApp, correctPin, device as phone, resetDevice } from '../../../utils/testing/lockHarness';
import { act, useEffect, useReducer } from 'react';
import { Address, beginCell } from '@ton/core';
import { advanceClock } from '../../../utils/testing/clock';
import { findAll, render } from '../../../utils/testing/renderer';

// Which account pays for a TonConnect sendTransaction, and what is left of the request, when a link
// selects another account while the transfer is open.
// Real: the request button, its preparation and callback, TransferFragment, TransferSingle, TransferBatch,
// the account and request state in Recoil, the Changelly link handler and native-stack.
// Replaced: storages, chain requests, the bridge, native views, and useKeysAuth, which like the real one
// takes the current account when the caller names none. Nothing is signed: the wallet contract is a stub

const kv = () => {
    const values = new Map<string, any>();
    const get = (key: string) => values.get(key);
    return { getBoolean: get, getString: get, getNumber: get, set: (key: string, value: any) => { values.set(key, value); }, delete: (key: string) => { values.delete(key); }, clearAll: () => values.clear() };
};
const stores = { storage: kv(), sharedStoragePersistence: kv(), storagePersistence: kv(), storageQuery: kv() };
const sent: { key: number, wallet: number }[] = [];
const answers: string[] = [];
const auth: (() => void)[] = [];
let holdAuth = false;
let mismatch: 'contract' | 'keys' | null = null;
let failAuth = false;
let network: 'up' | 'held' | 'down' = 'up';
const deliveries: (() => void)[] = [];
let ledger: any = {};
const ledgerListeners = new Set<() => void>();
let deviceError = 'Error';
const device: ((signed: boolean) => void)[] = [];
const gasless: (() => Promise<any>)[] = [];
const A = 1, B = 2;
const address = (id: number) => new Address(0, Buffer.alloc(32, id));
const actual = (path: string) => jest.doMock(path, () => jest.requireActual(path));

jest.doMock('../../../storage/storage', () => stores);
jest.doMock('../../../storage', () => ({ saveErrorLog: () => { } }));
actual('../../../storage/appState');
jest.doMock('../../../components/secure/AuthWalletKeys', () => ({
    updateLastAuthTimestamp: () => { },
    useKeysAuth: () => ({
        authenticate: async (style: any) => {
            const { getCurrentAddress } = require('../../../storage/appState');
            const account = style?.selectedAccount ?? getCurrentAddress();
            if (failAuth) throw Error('identity-mismatch');
            if (holdAuth) await new Promise<void>((resolve) => { auth.push(resolve); });
            const publicKey = mismatch === 'keys' ? Buffer.alloc(32, B) : account.publicKey;
            return { keyPair: { publicKey, secretKey: publicKey } };
        }
    })
}));
jest.doMock('@tonconnect/protocol', () => ({
    CHAIN: { MAINNET: '-239', TESTNET: '-3' }, CONNECT_ITEM_ERROR_CODES: { UNKNOWN_ERROR: 0, METHOD_NOT_SUPPORTED: 400 }, CONNECT_EVENT_ERROR_CODES: {},
    SEND_TRANSACTION_ERROR_CODES: { USER_REJECTS_ERROR: 300, UNKNOWN_ERROR: 0 }, SessionCrypto: class { constructor(readonly keys: any) { } }
}));
jest.doMock('../../../engine/api/sendTonConnectResponse', () => ({
    sendTonConnectResponse: async ({ response, sessionCrypto }: any) => { answers.push(`${sessionCrypto.keys.publicKey} ${response.error ? { 300: 'rejection', 0: 'unknown' }[response.error.code as number] : 'result'} ${response.id}`); }
}));
jest.doMock('../../../engine/contractFromPublicKey', () => ({
    contractFromPublicKey: (publicKey: Buffer) => ({
        address: address(mismatch === 'contract' ? B : publicKey[0]), init: null,
        createTransfer: ({ secretKey }: any) => beginCell().storeUint(secretKey[0], 8).storeUint(publicKey[0], 8).endCell()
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
        const key = body.loadUint(8);
        // Fee estimation uses an empty key and is never sent
        sent.push({ key, wallet: body.loadUint(8) });
    }
};
jest.doMock('../../../engine/clients', () => ({ queryClient: { getQueryCache: () => ({}) } }));
jest.doMock('../../../engine/utils/getQueryData', () => ({ getQueryData: () => undefined }));
jest.doMock('../../../engine/api/fetchConfig', () => ({ fetchConfig: async () => ({ wallets: { restrict_send: [], spam: [] } }) }));
jest.doMock('../../../engine/api/fetchSeqno', () => ({ fetchSeqno: async () => 1 }));
jest.doMock('../../../engine/accountWatcher', () => ({ getLastBlock: async () => 1 }));
jest.doMock('../../../engine/metadata/fetchMetadata', () => ({ fetchMetadata: async () => ({ interfaces: [] }) }));
jest.doMock('../../../utils/estimateFees', () => ({ estimateFees: () => 1n }));
jest.doMock('../../../engine/getters/getAccountLite', () => ({ getAccountLite: () => ({ balance: 5000000000n }) }));
jest.doMock('../../../engine/getters/getJettonMaster', () => ({ getJettonMaster: () => null }));
jest.doMock('../../../engine/transactions/parseWalletTransaction', () => ({ parseBody: () => null }));
jest.doMock('../../../engine/transactions/resolveOperation', () => ({ resolveOperation: () => ({ address: '' }) }));
jest.doMock('../../../engine/transactions/parseMessageBody', () => ({ OperationType: {}, parseMessageBody: () => null }));
jest.doMock('../../../engine/effects/onAccountTouched', () => ({ onAccountTouched: () => { } }));
jest.doMock('../../../engine/api/gasless/fetchGaslessSend', () => ({ GaslessSendError: {}, fetchGaslessSend: () => gasless.shift()!() }));
jest.doMock('../../../utils/gasless/updateTargetAmount', () => ({ getGaslessRecipientAmount: () => 5n }));
jest.doMock('../../ledger/components/TransportContext', () => ({
    useLedgerTransport: () => {
        const [, update] = useReducer((count: number) => count + 1, 0);
        useEffect(() => { ledgerListeners.add(update); return () => { ledgerListeners.delete(update); }; }, []);
        return ledger;
    }
}));
jest.doMock('../../ledger/utils/resolveLedgerPayload', () => ({ resolveLedgerPayload: () => null }));
jest.doMock('../../../utils/ledger/isLedgerTonAppReady', () => ({ isLedgerTonAppReady: async () => true }));
jest.doMock('../../../utils/ledger/checkLedgerTonAppVersion', () => ({ checkLedgerTonAppVersion: async () => true }));
jest.doMock('@ledgerhq/hw-transport', () => ({ TransportStatusError: class { } }));
jest.doMock('react-native-gesture-handler', () => ({ ScrollView: 'ScrollView' }));
jest.doMock('../../../engine/api/gasless/fetchGaslessEstimate', () => ({}));
jest.doMock('../../../engine/api/changelly/fetchChangellyTransactionDetails', () => ({ fetchChangellyTransactionDetails: async () => ({ id: 'order' }) }));
jest.doMock('../../../engine/hooks/dapps/useExtensions', () => ({}));
jest.doMock('../../../engine/hooks/staking/useEthena', () => ({ useEthena: () => ({}) }));
jest.doMock('../../../engine/hooks/useWalletVersion', () => ({ useWalletVersion: () => 'v5R1' }));
jest.doMock('../../../engine/hooks/jettons/useGaslessConfig', () => ({ useGaslessConfig: () => ({}) }));
jest.doMock('../../../engine/hooks/appstate/useWalletSettings', () => ({ useWalletSettings: () => [{}] }));
jest.doMock('../../../engine/hooks/holders/useHoldersProfile', () => ({ useHoldersProfile: () => ({}) }));
jest.doMock('../../../engine/hooks/contacts/useAddressBook', () => ({ useAddressBook: () => [{ contacts: {}, denyList: {} }] }));
jest.doMock('../../../engine/AddressBookContext', () => ({ useAddressBookContext: () => ({ asContact: () => null }) }));
jest.doMock('../../../engine/types', () => ({ WalletVersions: { v4R2: 'v4R2', v5R1: 'v5R1' }, TransactionType: { TON: 'ton' } }));
jest.doMock('../../../engine/tonconnect', () => ({ getLastReturnStrategy: () => null, clearLastReturnStrategy: () => { } }));
jest.doMock('../../../engine/state/pending', () => ({ PendingTransactionStatus: {}, ledgerOrderToPendingTransactionBody: () => null }));
jest.doMock('../../../engine/hooks/appstate', () => ({ ...jest.requireActual('../../../engine/hooks/appstate/useSelectedAccount'), useBiometricsState: () => null, useSetBiometricsState: () => () => { } }));
jest.doMock('../../../engine/hooks', () => {
    const load = (path: string): any => jest.requireActual(`../../../engine/hooks/${path}`);
    const { useSelectedAccount } = load('appstate/useSelectedAccount');
    const config = { rootDnsAddress: address(9).toString() };
    return {
        useSelectedAccount, useNetwork: () => ({ isTestnet: false }), useTheme: () => ({}), useClient4: () => client,
        useConfig: () => config, useBounceableWalletFormat: () => [true], useAccountLite: () => ({ balance: 5000000000n }),
        useDenyAddress: () => false, useIsSpamWallet: () => false, useJetton: () => gasless.length > 0 ? { balance: 100n, decimals: 9, symbol: 'J' } : null, useContact: () => null, useRegisterPending: () => () => { },
        useAddressFormatsHistory: () => ({ getAddressFormat: () => undefined }), useAppData: () => null, useAppManifest: () => null, useServerConfig: () => ({}),
        get useConnectAppByClientSessionId() { return load('dapps/useConnectApp').useConnectAppByClientSessionId; },
        get useConnectCallback() { return load('dapps/useConnectCallback').useConnectCallback; },
        get usePrepareConnectTxRequest() { return load('dapps/usePrepareConnectRequest').usePrepareConnectTxRequest; }
    };
});
jest.doMock('../../../secure/KnownWallets', () => ({ useKnownWallets: () => ({}) }));
jest.doMock('../../../analytics/mixpanel', () => ({ MixpanelEvent: {}, trackEvent: () => { } }));
jest.doMock('../../../analytics/appsflyer', () => ({ AppsFlyerEvent: {}, trackAppsFlyerEvent: () => { } }));
jest.doMock('../../../analytics/maestra', () => ({ trackMaestraSent: () => { } }));
const returnToApp = jest.fn();
jest.doMock('../../../modules/Minimizer', () => ({ goBack: returnToApp }));
jest.doMock('../../../utils/copyText', () => ({}));
jest.doMock('../../../utils/solana/address', () => ({ solanaAddressFromPublicKey: () => 'none' }));
jest.doMock('../../../components/WebViewPreloaderContext', () => ({ useWebViewPreloader: () => ({ clearWebViewLocalStorage: () => { } }) }));
jest.doMock('../../../components/toast/ToastProvider', () => ({ ToastDuration: {}, useToaster: () => ({ show: () => { }, push: () => { } }) }));
for (const name of ['ScreenHeader', 'RoundButton', 'WImage', 'ItemCollapsible', 'ItemGroup', 'PriceComponent', 'ItemDivider']) {
    jest.doMock(`../../../components/${name}`, () => ({ [name]: name }));
}
jest.doMock('../../../components/skeletons/TransferSkeleton', () => ({ TransferSkeleton: 'TransferSkeleton' }));
jest.doMock('../../../components/address/AddressComponent', () => ({ AddressComponent: 'AddressComponent' }));
jest.doMock('../../../components/ConnectedAppButton', () => ({}));
jest.doMock('../../../components/ValueComponent', () => ({}));
jest.doMock('../../../components/styles', () => ({ Typography: {} }));
jest.doMock('../components/TransferSingleView', () => ({ TransferSingleView: 'TransferSingleView' }));
jest.doMock('../../wallet/views/DappRequestButton', () => ({ DappRequestButton: 'DappRequestButton' }));
jest.doMock('@react-navigation/bottom-tabs', () => ({ useBottomTabBarHeight: () => 0 }));
jest.doMock('@assets/ic-alert.svg', () => 'Icon', { virtual: true });
jest.doMock('@assets/ic-ton-acc.svg', () => 'Icon', { virtual: true });
jest.doMock('@assets/ic-verified.png', () => 'Icon', { virtual: true });
jest.doMock('@assets/ic-info-round.png', () => 'Icon', { virtual: true });
jest.doMock('expo-application', () => ({}));
jest.doMock('expo-status-bar', () => ({ StatusBar: 'StatusBar' }));
jest.doMock('expo-image', () => ({ Image: 'Image' }));
Object.assign(require('react-native'), { ScrollView: 'ScrollView', Pressable: 'Pressable' });

const { extensionKey } = require('../../../engine/hooks/dapps/useAddExtension') as typeof import('../../../engine/hooks/dapps/useAddExtension');
const URL = 'https://dapp.example';
let unmount: (() => Promise<void>) | null = null;

async function launch(messages = 1) {
    const { NavigationContainer, createNavigationContainerRef } = require('@react-navigation/native') as typeof import('@react-navigation/native');
    const { createNativeStackNavigator } = require('@react-navigation/native-stack') as typeof import('@react-navigation/native-stack');
    const { RecoilRoot, useRecoilValue } = require('recoil') as typeof import('recoil');
    const { TransferFragment } = require('./TransferFragment');
    const { TransferSingle } = require('../components/TransferSingle');
    const { TransferRequestGuard } = require('./transferRequest');
    const { LedgerSignTransferFragment } = require('../../ledger/LedgerSignTransferFragment');
    const { TonConnectTxRequestButton } = require('../../wallet/views/tonconnect/TonConnectTxRequestButton');
    const { TypedNavigation } = require('../../../utils/useTypedNavigation') as typeof import('../../../utils/useTypedNavigation');
    const { useSetAppState } = require('../../../engine/hooks/appstate/useSetAppState');
    const { useConnectPendingRequests } = require('../../../engine/hooks/dapps/useConnectPendingRequests');
    const { useUpdatePendingRequests } = require('../../../engine/hooks/dapps/useUpdatePendingRequests');
    const { pendingRequestsState } = require('../../../engine/state/tonconnect');
    const { getAppState } = require('../../../storage/appState') as typeof import('../../../storage/appState');
    const { resolveAndNavigateToChangellyOrder } = require('../../../utils/link-navigator/resolveAndNavigateToChangellyOrder');
    const { AppAuthFragment } = require('../../AppAuthFragment');
    const Stack = createNativeStackNavigator<any>();
    const navRef = createNavigationContainerRef<any>();
    let requests: any[] = [], updateAppState: any, addRequests: any;
    const Changelly = () => null;
    let bucketB: any[] = [];
    // The gasless screen alone: its estimate needs a jetton wallet on chain
    const Gasless = ({ route }: any) => <TransferSingle {...route.params} />;
    const Home = () => {
        [requests] = useConnectPendingRequests();
        bucketB = useRecoilValue<any>(pendingRequestsState)[`${address(B)}`] ?? [];
        updateAppState = useSetAppState();
        addRequests = useUpdatePendingRequests();
        return requests.map((request) => <TonConnectTxRequestButton key={request.id} request={request} isTestnet={false} />);
    };
    const params = [JSON.stringify({ messages: Array.from({ length: messages }, () => ({ address: address(8).toString(), amount: '1000' })) })];
    const app = await render(
        <RecoilRoot>
            <NavigationContainer ref={navRef}>
                <Stack.Navigator initialRouteName={'Home'}>
                    <Stack.Screen name={'Home'} component={Home} />
                    <Stack.Screen name={'Gasless'} component={Gasless} />
                    <Stack.Screen name={'LedgerSignTransfer'} component={LedgerSignTransferFragment} />
                    <Stack.Screen name={'AppAuth'} component={AppAuthFragment} options={{ presentation: 'fullScreenModal' }} />
                    <Stack.Screen name={'ChangellyOrder'} component={Changelly} />
                    <Stack.Screen name={'Transfer'} component={TransferFragment} options={{ presentation: 'modal' }} />
                </Stack.Navigator>
            </NavigationContainer>
        </RecoilRoot>
    );
    unmount = app.unmount;
    await act(async () => { addRequests(`${address(A)}`, () => [{ method: 'sendTransaction', id: '1', from: 'client-1', params }]); });
    const navigation = new TypedNavigation({ navigate: (to: any) => navRef.navigate(to), reset: (state: any) => navRef.reset(state) });
    const settle = () => act(async () => { await advanceClock(100); });
    const select = (id: number) => updateAppState({ ...getAppState(), selected: id - 1 }, false);
    const confirmAction = () => {
        const [single] = findAll(app.container, 'TransferSingleView').filter(({ props }) => props.doSend);
        return single ? single.props.doSend : findAll(app.container, 'RoundButton')[0].props.action;
    };
    const press = async () => {
        const send = confirmAction();
        await act(async () => { void Promise.resolve(send()).catch(() => { }); });
        await settle();
    };
    return {
        requestsOfB: () => bucketB.map(({ id }) => id),
        addRequest: (id: number, request: any) => act(async () => { addRequests(`${address(id)}`, (all: any[]) => [...all, { method: 'sendTransaction', params, ...request }]); }),
        openTransfer: async (extra: any) => {
            const target = { target: address(8).toString(), amount: 1000n, amountAll: false, payload: null, stateInit: null };
            await act(async () => { navigation.navigateTransfer({ text: null, order: { type: 'order', messages: [target] }, ...extra }); });
            await settle();
        },
        openLedger: async (extra: any) => {
            await act(async () => { navigation.navigateLedgerSignTransfer({ text: null, order: { type: 'ledger', target: address(8).toString(), amount: 1000n, amountAll: false, payload: null, stateInit: null }, ...extra }); });
            await settle();
        },
        lock: () => act(async () => { navRef.navigate('AppAuth'); }),
        enterPin: async () => { await act(async () => { await findAll(app.container, 'PasscodeInput').pop()!.props.onEntered(correctPin); }); await settle(); },
        // Without a reset, as a link leaves it when the lock refuses the navigation
        selectUnderLock: (id: number) => act(async () => { select(id); }),
        selectLedger: (id: number) => act(async () => {
            ledger = { ...ledger, addr: { acc: id, address: address(id).toString(), publicKey: Buffer.alloc(32, id) } };
            ledgerListeners.forEach((update) => update());
        }),
        openGasless: async (answer: any) => {
            const guard = new TransferRequestGuard({ isOwner: () => true, answer, remove: () => { }, leave: () => { navRef.goBack(); } });
            const cell = beginCell().endCell();
            await act(async () => {
                navRef.navigate('Gasless', {
                    guard, callback: (ok: boolean, result: any) => guard.answer(ok, result), restricted: false, text: null, metadata: {},
                    target: { address: address(8), active: true }, jettonTarget: { address: address(7), active: true },
                    fees: { type: 'gasless', value: 1n, params: { ok: true, messages: [] } },
                    order: { type: 'order', messages: [{ target: address(8).toString(), amount: 1000n, amountAll: false, payload: cell, stateInit: null }] }
                });
            });
            return guard;
        },
        goBack: async () => { await act(async () => { navRef.goBack(); }); await settle(); },
        deliver: async () => { await act(async () => { deliveries.splice(0).forEach((done) => done()); }); await settle(); },
        wait: (ms: number) => act(async () => { await advanceClock(ms); }),
        finishDevice: async (signed: boolean) => { await act(async () => { device.splice(0).forEach((done) => done(signed)); }); await settle(); },
        openChangellyLink: async (id: number) => {
            await act(async () => { await resolveAndNavigateToChangellyOrder({ selectedTonAddress: address(A), navigation, updateAppState, isTestnet: false, transactionId: 'order', address: address(id).toString(), ledgerContext: { wallets: [] } }); });
            await settle();
        },
        routes: () => navRef.getRootState().routes.map((route: any) => route.name),
        requests: () => requests.map(({ id }) => id),
        open: async () => { await act(async () => { findAll(app.container, 'DappRequestButton')[0].props.onPress(); }); await settle(); },
        confirm: press,
        confirmAction,
        finishAuth: async () => { await act(async () => { auth.splice(0).forEach((done) => done()); }); await settle(); },
        // As WalletItem and most links do
        selectAccount: async (id: number) => { await act(async () => { select(id); navigation.navigateAndReplaceHome(); }); await settle(); },
        // Opens over the transfer and goes back to it
        visitChangellyLink: async (id: number) => {
            await act(async () => { await resolveAndNavigateToChangellyOrder({ selectedTonAddress: address(A), navigation, updateAppState, isTestnet: false, transactionId: 'order', address: address(id).toString(), ledgerContext: { wallets: [] } }); });
            await act(async () => { navRef.goBack(); });
            await settle();
        }
    };
}

beforeEach(() => {
    resetDevice();
    Object.values(stores).forEach((one) => one.clearAll());
    [sent, answers, auth].forEach((list) => { list.length = 0; });
    [deliveries, device, gasless].forEach((list) => { list.length = 0; });
    network = 'up';
    ledger = {
        ledgerConnection: {}, addr: { acc: 0, address: address(A).toString(), publicKey: Buffer.alloc(32, A) }, onShowLedgerConnectionError: () => { },
        tonTransport: { signTransaction: () => new Promise((resolve, reject) => { device.push((signed) => signed ? resolve(beginCell().storeUint(A, 8).storeUint(A, 8).endCell()) : reject(Object.assign(Error('rejected'), { name: deviceError }))); }) }
    };
    mismatch = null;
    holdAuth = false;
    failAuth = false;
    deviceError = 'Error';
    const base64 = (size: number, id: number) => Buffer.alloc(size, id).toString('base64');
    stores.storage.set('app_state', JSON.stringify({
        version: 2, selected: 0,
        addresses: [A, B].map((id) => ({ version: 'v5R1', address: address(id).toString(), publicKey: base64(32, id), secretKeyEnc: base64(64, id), utilityKey: base64(32, id) }))
    }));
    const key = extensionKey(URL);
    for (const id of [A, B]) {
        stores.storagePersistence.set(`${address(id)}/connectConnectedApps`, JSON.stringify({ [key]: [{ type: 'remote', sessionKeyPair: { publicKey: `session-${id}`, secretKey: '' }, clientSessionId: `client-${id}`, replyItems: [] }] }));
        stores.storagePersistence.set(`${address(id)}/tonconnect.extensions`, JSON.stringify({ [key]: { date: 0, name: 'dapp', url: URL, iconUrl: '', autoConnectDisabled: false, manifestUrl: '' } }));
    }
});
afterEach(async () => {
    await unmount?.();
    unmount = null;
    await closeApp();
});

describe.each([['single', 1], ['batch', 2]])('a %s sendTransaction of account A', (_, messages) => {
    it('control: is paid by A and leaves the list when nothing is switched', async () => {
        const app = await launch(messages);
        await app.open();
        await app.confirm();
        expect(sent).toEqual([{ key: A, wallet: A }]);
        expect(answers).toEqual(['session-1 result 1']);
        expect(app.requests()).toEqual([]);
        expect(app.routes()).toEqual(['Home']);
    });

    it.each(['confirm', 'goBack'] as const)('discards a stale queue entry after %s', async (action) => {
        const app = await launch(messages);
        await app.open();
        await app[action]();
        await app.addRequest(A, { id: '1', from: 'client-1' });
        await app.open();
        expect(app.routes()).toEqual(['Home']);
        expect(app.requests()).toEqual([]);
        expect(answers).toHaveLength(1);
        expect(sent).toHaveLength(action === 'confirm' ? 1 : 0);
    });

    it('does not send a second time from a stale transfer route', async () => {
        const app = await launch(messages);
        await app.open();
        await app.confirm();
        const callback = jest.fn();
        await app.openTransfer({
            request: { owner: { account: address(A).toString(), sessionPublicKey: 'session-1' }, from: 'client-1', id: '1', appUrl: URL },
            callback
        });
        await app.confirm();
        expect(sent).toHaveLength(1);
        expect(callback).not.toHaveBeenCalled();
    });

    it('does not dispatch if the transfer record cannot be persisted', async () => {
        const app = await launch(messages);
        await app.open();
        const persist = stores.storagePersistence.set;
        const spy = jest.spyOn(stores.storagePersistence, 'set').mockImplementation((key, value) => {
            if (!key.startsWith('tonconnect/transactions/')) persist(key, value);
        });
        try {
            await app.confirm();
            expect(sent).toEqual([]);
            expect(answers).toEqual(['session-1 rejection 1']);
            expect(app.routes()).toEqual(['Home']);
        } finally {
            spy.mockRestore();
        }
    });

    it.each(['contract', 'keys'] as const)('rejects mismatched %s before dispatch', async (part) => {
        const app = await launch(messages);
        await app.open();
        mismatch = part;
        await app.confirm();
        expect(sent).toEqual([]);
        expect(answers).toEqual(['session-1 rejection 1']);
        expect(app.requests()).toEqual([]);
    });

    it('is never paid by B after a link has selected B', async () => {
        const app = await launch(messages);
        await app.open();
        await app.visitChangellyLink(B);
        expect(app.routes()).toEqual(['Home', 'Transfer']);
        await app.confirm();
        expect(sent.filter(({ wallet }) => wallet !== A)).toEqual([]);
    });

    it('cannot be sent again from A after it was answered while B was selected', async () => {
        const app = await launch(messages);
        await app.open();
        await app.visitChangellyLink(B);
        await app.confirm();
        await app.selectAccount(A);
        if (app.requests().length > 0) {
            await app.open();
            await app.confirm();
        }
        expect(sent.length).toBeLessThanOrEqual(1);
    });

    it('leaves the list of A when a switch to B has rejected it', async () => {
        const app = await launch(messages);
        await app.open();
        await app.selectAccount(B);
        expect(answers).toEqual(['session-1 rejection 1']);
        await app.selectAccount(A);
        expect(app.requests()).toEqual([]);
    });

    it('is not sent when authentication ends after the switch has rejected it', async () => {
        holdAuth = true;
        const app = await launch(messages);
        await app.open();
        await app.confirm();
        await app.selectAccount(B);
        expect(answers).toEqual(['session-1 rejection 1']);
        await app.finishAuth();
        expect(sent).toEqual([]);
    });

    it('is rejected once, and only it leaves the list, when B is selected at the confirmation', async () => {
        const app = await launch(messages);
        await app.addRequest(A, { id: '2', from: 'client-1' });
        await app.addRequest(B, { id: '1', from: 'client-1' });
        await app.open();
        await app.visitChangellyLink(B);
        await app.confirm();
        expect(sent).toEqual([]);
        expect(answers).toEqual(['session-1 rejection 1']);
        expect(app.routes()).toEqual(['Home']);
        expect(app.requestsOfB()).toEqual(['1']);
        await app.selectAccount(A);
        expect(app.requests()).toEqual(['2']);
    });

    it('is rejected, and the link stays open, when B is selected during authentication', async () => {
        holdAuth = true;
        const app = await launch(messages);
        await app.open();
        await app.confirm();
        await app.openChangellyLink(B);
        await app.finishAuth();
        expect(sent).toEqual([]);
        expect(answers).toEqual(['session-1 rejection 1']);
        expect(app.routes()).toEqual(['Home', 'Transfer', 'ChangellyOrder']);
        await app.goBack();
        expect(app.routes()).toEqual(['Home']);
    });

    it('is not sent when it was closed during authentication', async () => {
        holdAuth = true;
        const app = await launch(messages);
        await app.open();
        await app.confirm();
        await app.goBack();
        await app.finishAuth();
        expect(sent).toEqual([]);
        expect(answers).toEqual(['session-1 rejection 1']);
    });

    it('is sent once when it is confirmed twice', async () => {
        holdAuth = true;
        const app = await launch(messages);
        await app.open();
        await app.confirm();
        await app.confirm();
        await app.finishAuth();
        expect(sent).toEqual([{ key: A, wallet: A }]);
        expect(answers).toEqual(['session-1 result 1']);
    });

    it('is not rejected, nor offered again, when the screen is closed on the way to the network', async () => {
        network = 'held';
        const app = await launch(messages);
        await app.open();
        await app.confirm();
        await app.goBack();
        expect(answers).toEqual([]);
        expect(app.requests()).toEqual([]);
        await app.openChangellyLink(B);
        await app.deliver();
        expect(sent).toEqual([{ key: A, wallet: A }]);
        expect(answers).toEqual(['session-1 result 1']);
        // The end of the transfer does not close what the user has opened since
        expect(app.routes()).toEqual(['Home', 'ChangellyOrder']);
    });

    it('is answered as unknown, and not sent again, when the network never answers', async () => {
        network = 'down';
        const app = await launch(messages);
        await app.open();
        await app.confirm();
        await app.wait(120 * 1000);
        expect(answers).toEqual(['session-1 unknown 1']);
        network = 'up';
        await app.confirm();
        expect(sent).toEqual([]);
        expect(answers).toEqual(['session-1 unknown 1']);
        expect(app.routes()).toEqual(['Home']);
    });
});

it('another request takes the place of the open one, which is rejected', async () => {
    const app = await launch();
    await app.open();
    const callback = jest.fn();
    await app.openTransfer({ callback, request: { owner: { account: address(A).toString() }, from: '', id: '5', appUrl: URL } });
    expect(answers).toEqual(['session-1 rejection 1']);
    await app.confirm();
    expect(sent).toEqual([{ key: A, wallet: A }]);
    expect(callback.mock.calls.map(([ok]) => ok)).toEqual([true]);
});

describe('a transfer of a page in the app', () => {
    const request = { owner: { account: address(A).toString() }, from: '', id: '1', appUrl: URL };

    it('is refused after a switch and touches no pending request', async () => {
        const callback = jest.fn();
        const app = await launch();
        await app.openTransfer({ callback, request });
        await app.visitChangellyLink(B);
        await app.confirm();
        expect(sent).toEqual([]);
        expect(callback.mock.calls).toEqual([[false, null, false]]);
        await app.selectAccount(A);
        expect(app.requests()).toEqual(['1']);
    });
});

describe('a transfer without a request', () => {
    it('is sent from the selected account and calls back as before', async () => {
        const callback = jest.fn();
        const app = await launch();
        await app.openTransfer({ callback });
        await app.visitChangellyLink(B);
        await app.confirm();
        expect(sent).toEqual([{ key: B, wallet: B }]);
        expect(callback.mock.calls.map(([ok]) => ok)).toEqual([true, false]);
    });
});

describe('a gasless request', () => {
    it('may be sent again after the relayer has refused it', async () => {
        const answer = jest.fn();
        const app = await launch();
        gasless.push(async () => ({ ok: false, error: 'try-later' }), async () => ({ ok: true }), async () => ({ ok: true }));
        await app.openGasless(answer);
        await app.confirm();
        expect(answer).not.toHaveBeenCalled();
        await app.confirm();
        expect(answer.mock.calls.map(([ok, , unknown]) => [ok, unknown])).toEqual([[true, false]]);
    });

    it('is answered as unknown when a refusal follows an attempt without an answer', async () => {
        const answer = jest.fn();
        const app = await launch();
        gasless.push(async () => { throw Error('timeout'); }, async () => ({ ok: false, error: 'seqno' }), async () => ({ ok: true }));
        await app.openGasless(answer);
        await app.confirm();
        await app.wait(5000);
        expect(answer.mock.calls).toEqual([[false, null, true]]);
        await app.confirm();
        expect(gasless.length).toBe(1);
    });
});

describe('a Ledger request', () => {
    const request = { owner: { account: address(A).toString() }, from: '', id: '1', appUrl: URL };
    const results = (callback: jest.Mock) => callback.mock.calls.map(([ok, , unknown]) => [ok, unknown]);

    it('is sent once and answered once', async () => {
        const callback = jest.fn();
        const app = await launch();
        await app.openLedger({ callback, request });
        await app.confirm();
        await app.finishDevice(true);
        expect(sent.length).toBe(1);
        expect(results(callback)).toEqual([[true, false]]);
        expect(app.routes()).toEqual(['Home']);
    });

    it('never reaches the device for another Ledger account', async () => {
        ledger.addr = { acc: 1, address: address(B).toString(), publicKey: Buffer.alloc(32, B) };
        const callback = jest.fn();
        const app = await launch();
        await app.openLedger({ callback, request });
        await app.confirm();
        expect(device).toEqual([]);
        expect(results(callback)).toEqual([[false, false]]);
    });

    it.each([[A, B], [B, A]])('never reaches the device when the Ledger account changes under it (%s to %s)', async (loaded, selected) => {
        const callback = jest.fn();
        const app = await launch();
        await app.selectLedger(loaded);
        await app.openLedger({ callback, request });
        await app.selectLedger(selected);
        await app.confirm();
        expect(device).toEqual([]);
        expect(results(callback)).toEqual([[false, false]]);
    });

    it('is not sent when it was closed while the device was asking', async () => {
        const callback = jest.fn();
        const app = await launch();
        await app.openLedger({ callback, request });
        await app.confirm();
        expect(device.length).toBe(1);
        await app.goBack();
        await app.finishDevice(true);
        expect(sent).toEqual([]);
        expect(results(callback)).toEqual([[false, false]]);
    });

    it('is not rejected when it was closed on the way to the network', async () => {
        network = 'held';
        const callback = jest.fn();
        const app = await launch();
        await app.openLedger({ callback, request });
        await app.confirm();
        await app.finishDevice(true);
        await app.goBack();
        expect(callback).not.toHaveBeenCalled();
        await app.deliver();
        expect(results(callback)).toEqual([[true, false]]);
    });

    it('is not sent after it was rejected on the device', async () => {
        const callback = jest.fn();
        const app = await launch();
        await app.openLedger({ callback, request });
        await app.confirm();
        await app.finishDevice(false);
        await app.confirm();
        expect(device).toEqual([]);
        expect(results(callback)).toEqual([[false, false]]);
    });

    it('leaves a Ledger transfer without a request as it was', async () => {
        const callback = jest.fn();
        const app = await launch();
        await app.openLedger({ callback });
        await app.confirm();
        await app.finishDevice(true);
        expect(sent.length).toBe(1);
        expect(callback.mock.calls.map(([ok]) => ok)).toEqual([true, false]);
    });
});

describe.each([['single', 1], ['batch', 2]])('a %s request and the app lock', (_, messages) => {
    it('is sent once when its authentication ends under the lock, which stays', async () => {
        holdAuth = true;
        const app = await launch(messages);
        await app.open();
        const originalConfirm = app.confirmAction();
        await app.confirm();
        await app.lock();
        await app.finishAuth();
        expect(app.routes()).toEqual(['Home', 'Transfer', 'AppAuth']);
        await app.enterPin();
        expect(app.routes()).toEqual(['Home']);
        await act(async () => { await originalConfirm(); });
        expect(sent).toEqual([{ key: A, wallet: A }]);
        expect(answers).toEqual(['session-1 result 1']);
        expect(app.routes()).toEqual(['Home']);
    });

    it('is rejected, and closed after the PIN, when B was selected under the lock', async () => {
        holdAuth = true;
        const app = await launch(messages);
        await app.open();
        await app.confirm();
        await app.lock();
        await app.selectUnderLock(B);
        await app.finishAuth();
        expect(app.routes()).toEqual(['Home', 'Transfer', 'AppAuth']);
        await app.enterPin();
        expect(app.routes()).toEqual(['Home']);
        expect(sent).toEqual([]);
        expect(answers).toEqual(['session-1 rejection 1']);
    });

    it('is answered once when the network answers under the lock', async () => {
        network = 'held';
        const app = await launch(messages);
        await app.open();
        await app.confirm();
        await app.lock();
        await app.deliver();
        expect(app.routes()).toEqual(['Home', 'Transfer', 'AppAuth']);
        expect(sent).toEqual([{ key: A, wallet: A }]);
        expect(answers).toEqual(['session-1 result 1']);
    });
});

describe('the key of the account', () => {
    it('sends nothing on a mismatch, and closing answers once', async () => {
        failAuth = true;
        const app = await launch();
        await app.open();
        await app.confirm();
        expect(sent).toEqual([]);
        expect(answers).toEqual([]);
        expect(app.requests()).toEqual(['1']);
        await app.goBack();
        expect(answers).toEqual(['session-1 rejection 1']);
        expect(app.requests()).toEqual([]);
    });

    it('does not make another wallet version with the same key an owner', async () => {
        const state = JSON.parse(stores.storage.getString('app_state'));
        state.addresses[1].publicKey = state.addresses[0].publicKey;
        stores.storage.set('app_state', JSON.stringify(state));
        const app = await launch();
        await app.open();
        await app.visitChangellyLink(B);
        await app.confirm();
        expect(sent).toEqual([]);
        expect(answers).toEqual(['session-1 rejection 1']);
    });
});

it('a gasless callback that throws is not called again', async () => {
    const answer = jest.fn(() => { throw Error('callback'); });
    const app = await launch();
    gasless.push(async () => ({ ok: true }), async () => ({ ok: true }));
    await app.openGasless(answer);
    await app.confirm();
    expect(app.routes()).toEqual(['Home']);
    expect(answer).toHaveBeenCalledTimes(1);
    expect(gasless.length).toBe(1);
});

describe('transfer errors after dismissal and Ledger unlock', () => {
    const request = { owner: { account: address(A).toString() }, from: '', id: '1', appUrl: URL };

    it.each([
        ['the relayer refuses it', async () => ({ ok: false, error: 'not-enough' })],
        ['the relayer never answers', async () => { throw Error('timeout'); }]
    ])('tells the user that a closed gasless transfer has failed when %s', async (_, respond) => {
        let release = () => { };
        const app = await launch();
        gasless.push(async () => { await new Promise<void>((resolve) => { release = resolve; }); return respond(); });
        gasless.push(...Array(20).fill(respond));
        const guard = await app.openGasless(() => { });
        await app.confirm();
        // What the transfer screen does when it is closed
        guard.close();
        await app.goBack();
        await act(async () => { release(); });
        await app.wait(120 * 1000);
        expect(phone.alerts).toBe(1);
    });

    it('tells the user that a closed Ledger transfer has failed', async () => {
        network = 'down';
        const app = await launch();
        await app.openLedger({ callback: () => { }, request });
        await app.confirm();
        await app.finishDevice(true);
        await app.goBack();
        await app.wait(120 * 1000);
        expect(phone.alerts).toBe(1);
    });

    it('lets the user unlock the Ledger and confirm again', async () => {
        deviceError = 'LockedDeviceError';
        const callback = jest.fn();
        const app = await launch();
        await app.openLedger({ callback, request });
        await app.confirm();
        await app.finishDevice(false);
        expect(app.routes()).toEqual(['Home', 'LedgerSignTransfer']);
        await app.confirm();
        await app.finishDevice(true);
        expect(sent.length).toBe(1);
        expect(callback.mock.calls.map(([ok]) => ok)).toEqual([true]);
    });
});

it.each([1, 2])('does not offer an already delivered wallet transfer again after unlock (message count %i)', async count => {
    network = 'held';
    const app = await launch(count);
    const target = { target: address(8).toString(), amount: 1000n, amountAll: false, payload: null, stateInit: null };
    await app.openTransfer({ order: { type: 'order', messages: Array.from({ length: count }, (_, i) => ({ ...target, target: address(8 - i).toString() })) } });
    await app.confirm();
    await app.lock();
    await app.deliver();
    expect(sent).toHaveLength(1);
    expect(app.routes()).toEqual(['Home', 'Transfer', 'AppAuth']);
    await app.enterPin();
    if (app.routes().includes('Transfer')) {
        await app.confirm();
        await app.deliver();
    }
    expect(sent).toHaveLength(1);
    expect(app.routes()).toEqual(['Home']);
});
describe('successful transfers covered by the app lock', () => {
    it('started by a page, going back to it', async () => {
        network = 'held';
        const app = await launch();
        await app.openChangellyLink(A);
        await app.openTransfer({ back: 1, callback: jest.fn(), request: { owner: { account: address(A).toString() }, from: '', id: '9', appUrl: URL } });
        await app.confirm();
        await app.lock();
        await app.deliver();
        await app.enterPin();
        expect(app.routes()).toEqual(['Home', 'ChangellyOrder']);
    });

    it.each([[{}, ['Home']], [{ callback: () => { } }, ['Home', 'ChangellyOrder']]])('on a Ledger', async (extra, routes) => {
        network = 'held';
        const app = await launch();
        await app.openChangellyLink(A);
        await app.openLedger(extra);
        await app.confirm();
        await app.finishDevice(true);
        await app.lock();
        await app.deliver();
        await app.enterPin();
        expect(app.routes()).toEqual(routes);
        expect(sent).toHaveLength(1);
    });
});

it.each([[0, A], [0, B], [1, A], [1, B]])('preserves the link when delivery follows unlock (back=%i, account=%i)', async (back, account) => {
    network = 'held';
    const app = await launch();
    await app.openTransfer(back ? {
        back, callback: jest.fn(),
        request: { owner: { account: address(A).toString() }, from: '', id: '9', appUrl: URL }
    } : {});
    await app.confirm();
    await app.lock();
    await app.enterPin();
    await app.openChangellyLink(account);
    expect(app.routes()).toEqual(['Home', 'Transfer', 'ChangellyOrder']);
    await app.deliver();
    expect(sent).toHaveLength(1);
    expect(app.routes()).toEqual(['Home', 'Transfer', 'ChangellyOrder']);
    await app.goBack();
    expect(app.routes()).toEqual(['Home']);
});

it.each([1, 2])('defers returning to another app until the transfer is focused (%i)', async count => {
    returnToApp.mockClear();
    network = 'held';
    const app = await launch();
    const messages = [8, 7].slice(0, count).map(id => ({
        target: address(id).toString(), amount: 1000n, amountAll: false, payload: null, stateInit: null
    }));
    await app.openTransfer({ order: { type: 'order', messages }, source: { type: 'tonconnect', returnStrategy: 'back' } });
    const confirm = app.confirmAction();
    await app.confirm();
    await app.openChangellyLink(A);
    await app.deliver();
    expect(returnToApp).not.toHaveBeenCalled();
    await act(async () => { void confirm(); });
    await app.deliver();
    expect(sent).toHaveLength(1);
    await app.goBack();
    expect(returnToApp).toHaveBeenCalledTimes(1);
    expect(app.routes()).toEqual(['Home']);
});
