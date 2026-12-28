import '../../../utils/testing/reactNativeGlobals';
import { act } from 'react';
import { Address } from '@ton/core';
import { render } from '../../../utils/testing/renderer';

// Connecting an app again at the same address with a changed manifest.
// Real: useSaveAppConnection, useDAppBridge, the Recoil state with its updaters and the storage formats.
// Replaced: storages, the manifest request, navigation and everything around the wallet

const kv = () => {
    const values = new Map<string, any>();
    const get = (key: string) => values.get(key);
    return { getBoolean: get, getString: get, getNumber: get, set: (key: string, value: any) => { values.set(key, value); }, delete: (key: string) => { values.delete(key); }, clearAll: () => values.clear() };
};
const mockStores = { storage: kv(), sharedStoragePersistence: kv(), storagePersistence: kv(), storageQuery: kv() };
let mockManifest: any = null;

jest.mock('react-native', () => ({ Platform: { OS: 'android', select: (options: any) => options.android } }));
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
jest.mock('../../api/sendTonConnectResponse', () => ({ sendTonConnectResponse: async () => { } }));
jest.mock('../../getters/getAppManifest', () => ({ getAppManifest: async () => mockManifest }));
jest.mock('../../../fragments/secure/dapps/TonConnectAuthenticateFragment', () => ({ TonConnectAuthType: { Callback: 'callback' } }));
jest.mock('../../../fragments/ledger/components/TransportContext', () => ({ useLedgerTransport: () => ({}) }));
jest.mock('../../../utils/useTypedNavigation', () => ({ useTypedNavigation: () => ({}) }));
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
const [A, B] = [1, 2].map((id) => new Address(0, Buffer.alloc(32, id)));
const URL = 'https://dapp.example';
const OTHER_URL = 'https://other.example';
const key = extensionKey(URL);
const otherKey = extensionKey(OTHER_URL);
const NOW = 1_700_000_000_000;

const item = (url: string) => ({ date: 1, name: 'Old name', url, iconUrl: `${url}/old.png`, autoConnectDisabled: true, manifestUrl: `${url}/old.json` });
const fresh = { name: 'New name', url: URL, iconUrl: `${URL}/new.png`, autoConnectDisabled: false, manifestUrl: `${URL}/new.json` };
const injected = (account: Address, publicKey = '') => ({ type: 'injected' as any, replyItems: [{ name: 'ton_addr', address: account.toRawString(), network: '-239', walletStateInit: '', publicKey }] as any });
const stored = (account: Address, name: string) => JSON.parse(mockStores.storagePersistence.getString(`${account}/${name}`));

let unmount: (() => Promise<void>) | null = null;

async function launch() {
    const { RecoilRoot, useRecoilValue } = require('recoil') as typeof import('recoil');
    const { connectionsMapAtom, connectExtensionsMapAtom } = require('../../state/tonconnect') as typeof import('../../state/tonconnect');
    const { useSaveAppConnection } = require('./useSaveAppConnection') as typeof import('./useSaveAppConnection');
    const { useConnectApp } = require('./useConnectApp') as typeof import('./useConnectApp');
    const { useDAppBridge } = require('./useDAppBridge') as typeof import('./useDAppBridge');
    const signSheets: any[] = [], answers: any[] = [];
    const navigation: any = {
        navigateConnectAuth: ({ callback }: any) => callback({ ok: true, replyItems: injected(A, 'new').replyItems }),
        navigateTonConnectSign: (params: any) => signSheets.push(params)
    };
    let extensions: any, connections: any, save: ReturnType<typeof useSaveAppConnection>, find: ReturnType<typeof useConnectApp>, bridge: any;
    const Probe = () => {
        extensions = useRecoilValue(connectExtensionsMapAtom);
        connections = useRecoilValue(connectionsMapAtom);
        save = useSaveAppConnection();
        find = useConnectApp();
        bridge = useDAppBridge(URL, navigation);
        return null;
    };
    unmount = (await render(<RecoilRoot><Probe /></RecoilRoot>)).unmount;
    return {
        signSheets, answers,
        apps: (account: Address) => extensions[account.toString()],
        connections: (account: Address) => connections[account.toString()],
        find: (url: string) => find(url),
        save: (...args: Parameters<typeof save>) => act(async () => { await save(...args); }),
        page: async (name: string, ...args: any[]) => {
            bridge.ref.current = {
                injectJavaScript: (script: string) => { answers.push(JSON.parse(JSON.parse(/data: (".*")$/m.exec(script)![1])).data); }
            };
            await act(async () => { void bridge.onMessage({ nativeEvent: { data: JSON.stringify({ type: 'invokeRnFunc', invocationId: '1', name, args }) } }); });
        }
    };
}

beforeEach(() => {
    jest.spyOn(Date, 'now').mockReturnValue(NOW);
    Object.values(mockStores).forEach((one) => one.clearAll());
    const base64 = (size: number) => Buffer.alloc(size, 1).toString('base64');
    mockStores.storage.set('app_state', JSON.stringify({
        version: 2, selected: 0,
        addresses: [A, B].map((account) => ({ version: 'v5R1', address: account.toString(), publicKey: base64(32), secretKeyEnc: base64(64), utilityKey: base64(32) }))
    }));
    for (const account of [A, B]) {
        mockStores.storagePersistence.set(`${account}/tonconnect.extensions`, JSON.stringify({ [key]: item(URL), [otherKey]: item(OTHER_URL) }));
        mockStores.storagePersistence.set(`${account}/connectConnectedApps`, JSON.stringify({ [key]: [injected(account)], [otherKey]: [injected(account)] }));
    }
    mockManifest = { name: fresh.name, url: URL, iconUrl: fresh.iconUrl };
});
afterEach(async () => {
    await unmount?.();
    unmount = null;
    jest.restoreAllMocks();
});

const expectUntouched = (app: Awaited<ReturnType<typeof launch>>, account: Address) => {
    const apps = { [key]: item(URL), [otherKey]: item(OTHER_URL) };
    const connections = { [key]: [injected(account)], [otherKey]: [injected(account)] };
    expect(app.apps(account)).toEqual(apps);
    expect(app.connections(account)).toEqual(connections);
    expect(stored(account, 'tonconnect.extensions')).toEqual(apps);
    expect(stored(account, 'connectConnectedApps')).toEqual(connections);
};

describe('connecting an app again', () => {
    it('replaces its frozen item with the new metadata', async () => {
        const app = await launch();
        const previous = app.apps(A)[key];
        // Otherwise a change in place would go unnoticed here
        expect(Object.isFrozen(previous)).toBe(true);

        await app.save({ address: A.toString(), app: fresh, connections: [injected(A, 'new')] });

        const apps = { [key]: { ...fresh, date: NOW }, [otherKey]: item(OTHER_URL) };
        expect(app.apps(A)).toEqual(apps);
        expect(stored(A, 'tonconnect.extensions')).toEqual(apps);
        expect(app.find(URL)).toEqual({ ...fresh, date: NOW });
        expect(app.apps(A)[key]).not.toBe(previous);
        expect(previous).toEqual(item(URL));
    });

    it('keeps the earlier connection next to the new one', async () => {
        const app = await launch();
        await app.save({ address: A.toString(), app: fresh, connections: [injected(A, 'new')] });
        const connections = { [key]: [injected(A), injected(A, 'new')], [otherKey]: [injected(A)] };
        expect(app.connections(A)).toEqual(connections);
        expect(stored(A, 'connectConnectedApps')).toEqual(connections);
    });

    it('leaves the other account as it was', async () => {
        const app = await launch();
        await app.save({ address: A.toString(), app: fresh, connections: [injected(A, 'new')] });
        expect(app.apps(A)[key].name).toBe('New name');
        expectUntouched(app, B);
    });

    it('works any number of times', async () => {
        const app = await launch();
        await app.save({ address: A.toString(), app: fresh, connections: [] });
        await app.save({ address: A.toString(), app: { ...fresh, name: 'Newest name' }, connections: [] });
        expect(app.find(URL)?.name).toBe('Newest name');
    });

    it('shows the new metadata in the signData request of the page', async () => {
        const app = await launch();
        await app.page('connect', 2, { manifestUrl: fresh.manifestUrl, items: [{ name: 'ton_addr' }] });
        expect(app.answers).toMatchObject([{ event: 'connect' }]);
        await app.page('send', { method: 'signData', id: '1', params: [JSON.stringify({ type: 'text', text: 'x' })] });
        expect(app.signSheets.length).toBe(1);
        expect(app.signSheets[0].data.app).toMatchObject({ name: 'New name', iconUrl: fresh.iconUrl, url: URL });
        expectUntouched(app, B);
    });
});

it('connecting an app for the first time adds it to its account only', async () => {
    const url = 'https://first.example';
    const app = await launch();
    await app.save({ address: A.toString(), app: { ...fresh, url }, connections: [injected(A, 'new')] });
    expect(app.apps(A)).toEqual({ [key]: item(URL), [otherKey]: item(OTHER_URL), [extensionKey(url)]: { ...fresh, url, date: NOW } });
    expect(app.connections(A)[extensionKey(url)]).toEqual([injected(A, 'new')]);
    expectUntouched(app, B);
});
