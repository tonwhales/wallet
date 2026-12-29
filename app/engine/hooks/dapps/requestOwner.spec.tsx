import '../../../utils/testing/reactNativeGlobals';
import { act } from 'react';
import { Address } from '@ton/core';
import { Base64, SessionCrypto } from '@tonconnect/protocol';
import { render } from '../../../utils/testing/renderer';

// Which account a dApp request is filed under, and which one may sign it.
// Real: useHandleMessage with its decryption, useDAppBridge, useDisconnectApp, the Recoil state and
// the storage formats. Replaced: storages, the bridge, navigation and everything around the wallet.
// Session keys are generated for each run; there are no wallet keys here

const kv = () => {
    const values = new Map<string, any>();
    const get = (key: string) => values.get(key);
    return { getBoolean: get, getString: get, getNumber: get, set: (key: string, value: any) => { values.set(key, value); }, delete: (key: string) => { values.delete(key); }, clearAll: () => values.clear() };
};
const mockStores = { storage: kv(), sharedStoragePersistence: kv(), storagePersistence: kv(), storageQuery: kv() };
const mockOpened: any[] = [];
const mockSent: { response: any, to: string }[] = [];

jest.mock('react-native', () => ({ Platform: { OS: 'ios', select: (options: any) => options.ios } }));
jest.mock('react-native-webview', () => ({}));
jest.mock('expo-application', () => ({}));
jest.mock('../../../storage/storage', () => mockStores);
jest.mock('../../../storage', () => ({ saveErrorLog: () => { } }));
jest.mock('../../../storage/walletKeys', () => ({}));
jest.mock('../../../i18n/t', () => ({ t: (key: string) => key }));
jest.mock('../../../utils/log', () => ({ warn: () => { }, createLogger: () => ({ log: () => { } }) }));
jest.mock('../../../components/toast/ToastProvider', () => ({ useToaster: () => ({ show: () => { } }) }));
jest.mock('../../clients', () => ({}));
jest.mock('../../contractFromPublicKey', () => ({}));
jest.mock('../../types', () => ({ WalletVersions: { v4R2: 'v4R2', v5R1: 'v5R1' } }));
jest.mock('../../api/sendTonConnectResponse', () => ({ sendTonConnectResponse: async ({ response, clientSessionId }: any) => { mockSent.push({ response, to: clientSessionId }); } }));
jest.mock('../../getters/getAppManifest', () => ({}));
jest.mock('../../../fragments/secure/dapps/TonConnectAuthenticateFragment', () => ({ TonConnectAuthType: {} }));
const mockLedger: any = { tonTransport: {}, addr: null };
jest.mock('../../../fragments/ledger/components/TransportContext', () => ({ useLedgerTransport: () => mockLedger }));
jest.mock('../../../utils/useTypedNavigation', () => ({ useTypedNavigation: () => ({ navigateLedgerSignTransfer: (params: any) => mockOpened.push(params) }) }));
jest.mock('./useExtensions', () => ({}));
jest.mock('../useWalletVersion', () => ({ useWalletVersion: () => 'v5R1' }));
jest.mock('../appstate', () => jest.requireActual('../appstate/useSelectedAccount'));
jest.mock('..', () => ({
    useNetwork: () => ({ isTestnet: false }),
    get useSelectedAccount() { return (jest.requireActual('../appstate/useSelectedAccount') as any).useSelectedAccount; },
    get useConnectApp() { return (jest.requireActual('./useConnectApp') as any).useConnectApp; },
    get useConnectAppByClientSessionId() { return (jest.requireActual('./useConnectApp') as any).useConnectAppByClientSessionId; },
    get useAppConnections() { return (jest.requireActual('./useAppConnections') as any).useAppConnections; },
    get useDisconnectApp() { return (jest.requireActual('./useDisconnect') as any).useDisconnectApp; }
}));

const { extensionKey } = require('./useAddExtension') as typeof import('./useAddExtension');
const { ledgerWalletsKey } = require('../../../storage/ledgerWallet') as typeof import('../../../storage/ledgerWallet');
const A = 1, B = 2, LEDGER = 3;
const address = (id: number) => new Address(0, Buffer.alloc(32, id));
const URL = 'https://dapp.example';
const key = extensionKey(URL);
const dapps = [A, B, LEDGER].map(() => new SessionCrypto());
const wallets = [A, B, LEDGER].map(() => new SessionCrypto());
const PAYLOAD = JSON.stringify({ type: 'text', text: 'x' });
const TX = JSON.stringify({ messages: [{ address: address(9).toString(), amount: '1' }] });

const remote = (id: number, client = dapps[id - 1].sessionId) => ({ type: 'remote', sessionKeyPair: wallets[id - 1].stringifyKeypair(), clientSessionId: client, replyItems: [] });
const injected = (id: number) => ({ type: 'injected', replyItems: [{ name: 'ton_addr', address: address(id).toRawString(), network: '-239', walletStateInit: '', publicKey: '' }] });

let unmount: (() => Promise<void>) | null = null;

async function launch(options: { url?: string, address?: string, isLedger?: boolean } = {}) {
    const { RecoilRoot, useRecoilState, useRecoilValue } = require('recoil') as typeof import('recoil');
    const { appStateAtom } = require('../../state/appState');
    const { pendingRequestsState, connectionsMapAtom, connectExtensionsMapAtom } = require('../../state/tonconnect');
    const { getAppState } = require('../../../storage/appState');
    const { useHandleMessage } = require('./useHandleMessage');
    const { useAppsConnections } = require('./useAppConnections');
    const { useDAppBridge } = require('./useDAppBridge');
    const { useDisconnectApp } = require('./useDisconnect');
    let handle: any, pending: any, setPending: any, setSelected: any, setConnections: any, setExtensions: any, bridge: any, disconnect: any;
    const opened = mockOpened;
    const Probe = () => {
        const connections = Object.values(useAppsConnections()).flat().filter((item: any) => item.type === 'remote');
        handle = useHandleMessage(connections, { log: () => { }, warn: () => { } });
        [pending, setPending] = useRecoilState<any>(pendingRequestsState);
        [, setSelected] = useRecoilState<any>(appStateAtom);
        [, setConnections] = useRecoilState<any>(connectionsMapAtom);
        [, setExtensions] = useRecoilState<any>(connectExtensionsMapAtom);
        useRecoilValue(connectExtensionsMapAtom);
        bridge = useDAppBridge(options.url ?? URL, { navigateSolanaTransfer: (params: any) => opened.push(params), navigateTonConnectSign: (params: any) => opened.push(params), navigateTransfer: (params: any) => opened.push(params) }, options.address, options.isLedger);
        disconnect = useDisconnectApp();
        return null;
    };
    const app = await render(<RecoilRoot><Probe /></RecoilRoot>);
    unmount = app.unmount;
    const select = (id: number) => act(async () => {
        mockStores.storage.set('app_state', JSON.stringify({ ...JSON.parse(mockStores.storage.getString('app_state')), selected: id - 1 }));
        setSelected(getAppState());
    });
    const answers: any[] = [];
    return {
        opened, answers, select,
        // The handler as it is now, to deliver a message after a switch as a late event would
        handler: () => handle,
        message: (id: number, body: any, client = dapps[id - 1]) => ({
            lastEventId: `event-${id}`,
            data: JSON.stringify({ from: client.sessionId, message: Base64.encode(client.encrypt(JSON.stringify(body), Buffer.from(wallets[id - 1].sessionId, 'hex'))) })
        }),
        pending: (id: number) => (pending[address(id).toString()] ?? []).map((item: any) => item.id),
        setPending: (id: number, items: any[]) => act(async () => { setPending((all: any) => ({ ...all, [address(id).toString()]: items })); }),
        connect: (id: number, connection: any) => act(async () => { setConnections((all: any) => ({ ...all, [address(id).toString()]: { [key]: [...all[address(id).toString()][key], connection] } })); }),
        forget: (id: number) => act(async () => { setExtensions((all: any) => ({ ...all, [address(id).toString()]: {} })); }),
        // Files the app of the account under another spelling of its address
        register: (id: number, url: string) => act(async () => {
            const move = (all: any, change = (item: any) => item) => ({ ...all, [address(id).toString()]: { [extensionKey(url)]: change(all[address(id).toString()][key]) } });
            setConnections((all: any) => move(all));
            setExtensions((all: any) => move(all, (item) => ({ ...item, url })));
        }),
        disconnect: () => disconnect,
        page: async (name: string, ...args: any[]) => {
            bridge.ref.current = {
                injectJavaScript: (script: string) => { answers.push(JSON.parse(JSON.parse(/data: (".*")$/m.exec(script)![1])).data); }
            };
            await act(async () => { void bridge.onMessage({ nativeEvent: { data: JSON.stringify({ type: 'invokeRnFunc', invocationId: '1', name, args }) } }); });
        }
    };
}

const sign = (id = '1') => ({ method: 'signData', id, params: [PAYLOAD] });
const error = (id: string) => ({ id, error: { code: 100, message: 'Unknown account' } });

beforeEach(() => {
    Object.values(mockStores).forEach((one) => one.clearAll());
    mockSent.length = 0;
    mockOpened.length = 0;
    const base64 = (size: number, id: number) => Buffer.alloc(size, id).toString('base64');
    mockStores.storage.set('app_state', JSON.stringify({
        version: 2, selected: 0,
        addresses: [A, B].map((id) => ({ version: 'v5R1', address: address(id).toString(), publicKey: base64(32, id), secretKeyEnc: base64(64, id), utilityKey: base64(32, id) }))
    }));
    for (const id of [A, B, LEDGER]) {
        mockStores.storagePersistence.set(`${address(id)}/connectConnectedApps`, JSON.stringify({ [key]: [remote(id), injected(id)] }));
        mockStores.storagePersistence.set(`${address(id)}/tonconnect.extensions`, JSON.stringify({ [key]: { date: 0, name: 'dapp', url: URL, iconUrl: '', autoConnectDisabled: false, manifestUrl: '' } }));
    }
    mockStores.storage.set(ledgerWalletsKey, JSON.stringify([{ acc: 0, publicKey: Buffer.alloc(32, LEDGER), address: address(LEDGER).toString() }]));
});
afterEach(async () => {
    await unmount?.();
    unmount = null;
});

describe('an incoming request', () => {
    it('ignores a second delivery of the pending transaction without sending an error', async () => {
        const app = await launch();
        const event = app.message(A, { method: 'sendTransaction', id: '1', params: [TX] });
        await act(async () => { await app.handler()(event); });
        await act(async () => { await app.handler()(event); });
        expect(app.pending(A)).toEqual(['1']);
        expect(mockSent).toEqual([]);
    });

    it.each(['signData', 'sendTransaction'])('%s is filed under the account of its session after a switch', async (method) => {
        const app = await launch();
        const late = app.handler();
        const event = app.message(A, method === 'signData' ? sign() : { method, id: '1', params: [TX] });
        await app.select(B);
        await act(async () => { await late(event); });
        expect(app.pending(A)).toEqual(['1']);
        expect(app.pending(B)).toEqual([]);
        expect(mockSent).toEqual([]);
        // Otherwise the bridge would repeat the event to A and never send older ones to B
        expect(mockStores.storage.getString(`${address(A)}/connect_last_event_id`)).toBe('event-1');
        expect(mockStores.storage.getString(`${address(B)}/connect_last_event_id`)).toBeUndefined();
    });

    it('waits for the first one of the same session only', async () => {
        const app = await launch();
        await app.setPending(B, [{ ...sign('7'), from: dapps[A - 1].sessionId }]);
        await act(async () => { await app.handler()(app.message(A, sign('1'))); });
        await act(async () => { await app.handler()(app.message(A, sign('2'))); });
        expect(app.pending(A)).toEqual(['1']);
        expect(app.pending(B)).toEqual(['7']);
        expect(mockSent).toMatchObject([{ response: { id: '2', error: { message: 'Request already pending' } } }]);
    });

    it('is refused when several accounts share the client session', async () => {
        const app = await launch();
        await app.connect(B, remote(B, dapps[A - 1].sessionId));
        await act(async () => { await app.handler()(app.message(A, sign())); });
        expect(app.pending(A)).toEqual([]);
        expect(app.pending(B)).toEqual([]);
        expect(mockSent).toEqual([{ to: dapps[A - 1].sessionId, response: error('1') }]);
    });

    it('does not count an account that has disconnected the app', async () => {
        const app = await launch();
        await app.connect(B, remote(B, dapps[A - 1].sessionId));
        await app.forget(B);
        await act(async () => { await app.handler()(app.message(A, sign())); });
        expect(app.pending(A)).toEqual(['1']);
    });

    it('is refused when the app was disconnected in the meantime', async () => {
        const app = await launch();
        const late = app.handler();
        await app.forget(A);
        await act(async () => { await late(app.message(A, sign())); });
        expect(app.pending(A)).toEqual([]);
        expect(mockSent).toEqual([{ to: dapps[A - 1].sessionId, response: error('1') }]);
    });
});

it('a late disconnect removes the requests of its own account only', async () => {
    const app = await launch();
    const from = dapps[A - 1].sessionId;
    await app.setPending(A, [{ ...sign('1'), from }, { ...sign('2'), from: 'another app' }]);
    await app.setPending(B, [{ ...sign('3'), from }]);
    const disconnect = app.disconnect();
    await app.select(B);
    await act(async () => { disconnect(URL, '5'); });
    expect(app.pending(A)).toEqual(['2']);
    expect(app.pending(B)).toEqual(['3']);
});

describe('a page that disconnects itself', () => {
    it.each([
        ['at the registered address', URL, URL],
        ['at the registered address with a slash', URL, `${URL}/`],
        ['at a page of the app', URL, `${URL}/page`],
        ['at a page of the app with a slash', URL, `${URL}/page/`],
        ['at the address without the slash it is registered with', `${URL}/`, URL],
        ['at a page of an app registered with a slash', `${URL}/`, `${URL}/page`]
    ])('ends the connection of its account %s', async (_, registered, url) => {
        const app = await launch({ url });
        await app.register(A, registered);
        await app.setPending(A, [{ ...sign('1'), from: dapps[A - 1].sessionId }, { ...sign('2'), from: 'another app' }]);
        await app.setPending(B, [{ ...sign('3'), from: dapps[B - 1].sessionId }]);
        await app.page('restoreConnection');
        expect(app.answers.pop()).toMatchObject({ event: 'connect' });

        await app.page('disconnect');
        // The other side is told once, and only the requests of this session are gone
        expect(mockSent).toEqual([{ to: dapps[A - 1].sessionId, response: { event: 'disconnect', id: 0, payload: {} } }]);
        expect(app.pending(A)).toEqual(['2']);
        // The page is not connected again when it is loaded the next time
        await app.page('restoreConnection');
        expect(app.answers.pop()).toMatchObject({ event: 'connect_error' });

        // The other account keeps its connection
        expect(app.pending(B)).toEqual(['3']);
        await app.select(B);
        await app.page('restoreConnection');
        expect(app.answers.pop()).toMatchObject({ event: 'connect' });
    });
});

it('only the exact session, app and account may sign', () => {
    const { findRequestSigner } = require('../../tonconnect/requestOwner') as typeof import('../../tonconnect/requestOwner');
    const client = dapps[A - 1].sessionId;
    const owner = { account: address(A).toString(), sessionPublicKey: wallets[A - 1].stringifyKeypair().publicKey };
    expect(findRequestSigner(owner, client, URL)?.publicKey[0]).toBe(A);
    expect(findRequestSigner({ ...owner, sessionPublicKey: wallets[B - 1].stringifyKeypair().publicKey }, client, URL)).toBeNull();
    expect(findRequestSigner({ account: owner.account }, client, URL)).toBeNull();
    expect(findRequestSigner({ ...owner, account: address(B).toString() }, client, URL)).toBeNull();
    expect(findRequestSigner(owner, client, 'https://other.example')).toBeNull();
    expect(findRequestSigner(undefined, client, URL)).toBeNull();
});

describe('signData of a page in the app', () => {
    it('is bound to the account the page is connected to', async () => {
        const app = await launch();
        await app.page('restoreConnection');
        await app.page('send', sign());
        expect(app.opened.map(({ data }) => data.owner)).toEqual([{ account: address(A).toString() }]);
    });

    it('is refused when another account was selected since the page connected', async () => {
        const app = await launch();
        await app.page('restoreConnection');
        await app.select(B);
        await app.page('send', sign());
        expect(app.opened.length).toBe(0);
        expect(app.answers[1]).toEqual(error('1'));
    });

    it.each([true, undefined])('is refused for a Ledger address (isLedger: %s)', async (isLedger) => {
        const app = await launch({ address: address(LEDGER).toString(), isLedger });
        await app.page('restoreConnection');
        await app.page('send', sign());
        expect(app.opened.length).toBe(0);
        expect(app.answers[1]).toEqual(error('1'));
    });
});

describe('sendTransaction of a page in the app', () => {
    const send = { method: 'sendTransaction', id: '1', params: [TX] };

    it.each([true, false])('rejects a page requesting the wrong sender (Ledger %s)', async (isLedger) => {
        mockLedger.addr = { address: address(LEDGER).toString() };
        const app = await launch(isLedger ? { address: address(LEDGER).toString(), isLedger } : {});
        await app.page('restoreConnection');
        await app.page('send', { ...send, params: [JSON.stringify({ ...JSON.parse(TX), from: address(B).toString() })] });
        expect(app.opened).toHaveLength(0);
        expect(app.answers.slice(1)).toHaveLength(1);
    });

    it('is bound to the account the page is connected to', async () => {
        const app = await launch();
        await app.page('restoreConnection');
        await app.page('send', send);
        expect(app.opened.map(({ request }) => request)).toEqual([{ owner: { account: address(A).toString() }, from: '', id: '1', appUrl: URL }]);
        await act(async () => { app.opened[0].callback(false, null, true); });
        expect(app.answers[1]).toMatchObject({ id: '1', error: { code: 0 } });
    });

    it('is refused when another account was selected since the page connected', async () => {
        const app = await launch();
        await app.page('restoreConnection');
        await app.select(B);
        await app.page('send', send);
        expect(app.opened.length).toBe(0);
        expect(app.answers[1]).toEqual(error('1'));
    });

    it.each([[LEDGER, 1], [B, 0]])('opens on a Ledger only for its selected account (%s)', async (selected, count) => {
        mockLedger.addr = { address: address(selected).toString() };
        const app = await launch({ address: address(LEDGER).toString(), isLedger: true });
        await app.page('restoreConnection');
        await app.page('send', send);
        expect(app.opened.map(({ request }) => request.owner)).toEqual(Array(count).fill({ account: address(LEDGER).toString() }));
        expect(app.answers.slice(1)).toEqual(count ? [] : [error('1')]);
    });
});

describe('sendTransaction from a push', () => {
    const push = (shared: boolean, tx = TX) => {
        const { tryResolveTonconnectRequest } = require('../../../utils/link-navigator/tryResolveTonconnectRequest');
        if (shared) {
            mockStores.storagePersistence.set(`${address(B)}/connectConnectedApps`, JSON.stringify({ [key]: [remote(B, dapps[A - 1].sessionId)] }));
        }
        const body = JSON.stringify({ method: 'sendTransaction', id: 1, params: [tx] });
        tryResolveTonconnectRequest({
            query: { validUntil: Date.now(), from: dapps[A - 1].sessionId, to: address(A).toString(), message: Base64.encode(dapps[A - 1].encrypt(body, Buffer.from(wallets[A - 1].sessionId, 'hex'))) },
            isTestnet: false, toaster: { show: () => { } }, navigation: { navigateTransfer: (params: any) => mockOpened.push(params) }, updateAppState: () => { }
        });
    };

    it('does not reopen a handled push or enqueue it on late bridge delivery', async () => {
        const { remoteTransfer } = require('../../tonconnect/transferHistory');
        const app = await launch();
        const history = remoteTransfer(address(A).toString(), dapps[A - 1].sessionId,
            wallets[A - 1].stringifyKeypair().publicKey, '1');
        expect(history.claim()).toBe('new');
        push(false);
        const deliver = (id: string) => act(async () => {
            await app.handler()(app.message(A, { method: 'sendTransaction', id, params: [TX] }));
        });
        await deliver('1');
        expect(mockOpened).toEqual([]);
        expect(mockSent).toEqual([]);
        expect(app.pending(A)).toEqual([]);
        await deliver('2');
        expect(app.pending(A)).toEqual(['2']);
    });

    it.each([address(B).toString(), 'bad-address', ''])('rejects a push for a different or invalid sender (%s)', (from) => {
        push(false, JSON.stringify({ ...JSON.parse(TX), from }));
        expect(mockOpened).toHaveLength(0);
        expect(mockSent).toHaveLength(1);
        expect(mockSent[0].response).toMatchObject({ id: '1', error: { message: 'Invalid from address' } });
    });

    it('accepts the session owner given as a raw address', () => {
        push(false, JSON.stringify({ ...JSON.parse(TX), from: address(A).toRawString() }));
        expect(mockOpened).toHaveLength(1);
    });

    it('is bound to its account and session', () => {
        push(false);
        expect(mockOpened.map(({ request }) => request)).toEqual([{
            owner: { account: address(A).toString(), sessionPublicKey: wallets[A - 1].stringifyKeypair().publicKey }, from: dapps[A - 1].sessionId, id: '1', appUrl: URL
        }]);
    });

    it('is refused when several accounts share the client session', () => {
        push(true);
        expect(mockOpened.length).toBe(0);
        expect(mockSent).toEqual([{ to: dapps[A - 1].sessionId, response: error('1') }]);
    });
});

it.each(['sendSolanaTransaction', 'sendSolanaVersionedTransaction'])('distinguishes an uncertain %s from rejection', async method => {
    const { SEND_TRANSACTION_ERROR_CODES: codes } = require('@tonconnect/protocol');
    const app = await launch();
    for (const uncertain of [false, true]) {
        await app.page(method, 'offline-fixture');
        const request = app.opened.pop();
        await act(async () => { request.callback(false, null, uncertain); });
        expect(app.answers.pop()).toMatchObject({
            error: { code: uncertain ? codes.UNKNOWN_ERROR : codes.USER_REJECTS_ERROR }
        });
    }
});
