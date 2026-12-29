import { closeApp, resetDevice } from '../../../utils/testing/lockHarness';
import { act, createElement } from 'react';
import { keyPairFromSeed } from '@ton/crypto';
import nacl from 'tweetnacl';
import { advanceClock } from '../../../utils/testing/clock';
import { findAll, HostNode, render } from '../../../utils/testing/renderer';
import { verifySignedText } from '../../../utils/testing/verifySignData';

// signData with a text, from the call of a page in the app to the answer it gets, which is then checked the way
// a dApp checks it.
// Real: the injected script, useDAppBridge, the TonConnectSign screen and its buttons, the hash, the signature,
// the wallet address, the account state and native-stack.
// Replaced: the web view, storages, native views and useKeysAuth. The keys come from public seeds.
// Nothing may use the network: axios and fetch fail the test

const kv = () => {
    const values = new Map<string, any>();
    const get = (key: string) => values.get(key);
    return { getBoolean: get, getString: get, getNumber: get, set: (key: string, value: any) => { values.set(key, value); }, delete: (key: string) => { values.delete(key); }, clearAll: () => values.clear() };
};
const stores = { storage: kv(), sharedStoragePersistence: kv(), storagePersistence: kv(), storageQuery: kv() };
const actual = (path: string) => jest.doMock(path, () => jest.requireActual(path));
const A = 1, B = 2;
const keys = (id: number) => keyPairFromSeed(Buffer.alloc(32, id));
const URL = 'https://dapp.example';
const URL_WITH_PORT = 'https://port.example:8443';
const LONG_URL = `https://${'a-long-label-of-a-domain.'.repeat(8)}example:8443`;
// Accounts asked to authenticate, and the ends of those authentications
const asked: string[] = [];
const auth: ((ok: boolean) => void)[] = [];
const network = jest.fn(() => { throw Error('No network in this spec'); });

jest.doMock('axios', () => ({ __esModule: true, default: { get: network, post: network } }));
jest.doMock('../../../storage/storage', () => stores);
jest.doMock('../../../storage', () => ({ saveErrorLog: () => { } }));
actual('../../../storage/appState');
jest.doMock('../../../components/secure/AuthWalletKeys', () => ({
    updateLastAuthTimestamp: () => { },
    useKeysAuth: () => ({
        authenticate: async (style: any) => {
            const { getCurrentAddress } = require('../../../storage/appState');
            const account = style?.selectedAccount ?? getCurrentAddress();
            asked.push(account.address.toRawString());
            if (!await new Promise<boolean>((resolve) => { auth.push(resolve); })) throw Error('cancelled');
            return { keyPair: [A, B].map(keys).find(({ publicKey }) => publicKey.equals(account.publicKey)) };
        }
    })
}));
jest.doMock('../../../engine/clients', () => ({ whalesConnectEndpoint: 'https://bridge.invalid' }));
jest.doMock('../../../engine/hooks/dapps/useExtensions', () => ({}));
jest.doMock('../../../engine/hooks/useWalletVersion', () => ({ useWalletVersion: () => 'v5R1' }));
jest.doMock('../../../engine/hooks/appstate', () => jest.requireActual('../../../engine/hooks/appstate/useSelectedAccount'));
jest.doMock('../../../engine/hooks', () => {
    const load = (path: string): any => jest.requireActual(`../../../engine/hooks/${path}`);
    return {
        useTheme: () => ({}),
        get useNetwork() { return load('network/useNetwork').useNetwork; },
        get useSelectedAccount() { return load('appstate/useSelectedAccount').useSelectedAccount; },
        get useConnectApp() { return load('dapps/useConnectApp').useConnectApp; },
        get useAppConnections() { return load('dapps/useAppConnections').useAppConnections; },
        get useDisconnectApp() { return load('dapps/useDisconnect').useDisconnectApp; }
    };
});
jest.doMock('../../ledger/components/TransportContext', () => ({ useLedgerTransport: () => ({}) }));
jest.doMock('./TonConnectAuthenticateFragment', () => ({ TonConnectAuthType: {} }));
jest.doMock('../../../components/toast/ToastProvider', () => ({ useToaster: () => ({ show: () => { } }) }));
jest.doMock('../../../components/ScreenHeader', () => ({ ScreenHeader: 'ScreenHeader' }));
jest.doMock('../../../components/WImage', () => ({ WImage: 'WImage' }));
jest.doMock('../../../components/styles', () => ({ Typography: {} }));
jest.doMock('../../../components/basic/PerfView', () => ({ PerfView: 'View' }));
jest.doMock('react-native-typography', () => ({ iOSUIKit: {} }));
jest.doMock('react-native-webview', () => ({}));
jest.doMock('expo-application', () => ({}));
jest.doMock('expo-status-bar', () => ({ StatusBar: 'StatusBar' }));
jest.doMock('expo-image', () => ({ Image: 'Image' }));
Object.assign(require('react-native'), {
    ScrollView: 'ScrollView', ActivityIndicator: 'ActivityIndicator', Image: 'Image',
    // Like the real one, it does nothing while it is disabled
    Pressable: ({ children, disabled, onPress }: any) => createElement('Button', { disabled: !!disabled, press: () => { if (!disabled) onPress(); } }, children({ pressed: false }))
});

const { contractFromPublicKey } = require('../../../engine/contractFromPublicKey') as typeof import('../../../engine/contractFromPublicKey');
const { extensionKey } = require('../../../engine/hooks/dapps/useAddExtension') as typeof import('../../../engine/hooks/dapps/useAddExtension');
const address = (id: number) => contractFromPublicKey(keys(id).publicKey, 'v5R1' as any, false).address;

let unmount: (() => Promise<void>) | null = null;

async function launch(url = `${URL}/swap?ref=1`) {
    const { NavigationContainer, createNavigationContainerRef } = require('@react-navigation/native') as typeof import('@react-navigation/native');
    const { createNativeStackNavigator } = require('@react-navigation/native-stack') as typeof import('@react-navigation/native-stack');
    const { RecoilRoot, useSetRecoilState } = require('recoil') as typeof import('recoil');
    const { TonConnectSignFragment } = require('./TonConnectSignFragment');
    const { useDAppBridge } = require('../../../engine/hooks/dapps/useDAppBridge');
    const { useTypedNavigation } = require('../../../utils/useTypedNavigation') as typeof import('../../../utils/useTypedNavigation');
    const { appStateAtom } = require('../../../engine/state/appState');
    const { networkSelector } = require('../../../engine/state/network') as typeof import('../../../engine/state/network');
    const { getAppState } = require('../../../storage/appState') as typeof import('../../../storage/appState');
    const Stack = createNativeStackNavigator<any>();
    const navRef = createNavigationContainerRef<any>();
    let bridge: any, setAppState: any, setNetwork: any;
    const Page = () => {
        bridge = useDAppBridge(url, useTypedNavigation());
        setAppState = useSetRecoilState<any>(appStateAtom);
        setNetwork = useSetRecoilState(networkSelector);
        return null;
    };
    const app = await render(
        <RecoilRoot>
            <NavigationContainer ref={navRef}>
                <Stack.Navigator initialRouteName={'Page'}>
                    <Stack.Screen name={'Page'} component={Page} />
                    <Stack.Screen name={'TonConnectSign'} component={TonConnectSignFragment} options={{ presentation: 'modal' }} />
                </Stack.Navigator>
            </NavigationContainer>
        </RecoilRoot>
    );
    unmount = app.unmount;

    // The page: a plain window that runs the injected scripts
    const listeners: ((event: any) => void)[] = [];
    const window: any = {
        addEventListener: (_: string, listener: (event: any) => void) => { listeners.push(listener); },
        dispatchEvent: (event: any) => { listeners.forEach((listener) => listener(event)); },
        ReactNativeWebView: { postMessage: (data: string) => { void bridge.onMessage({ nativeEvent: { data } }); } }
    };
    const run = (script: string) => new Function('window', 'MessageEvent', script)(window, class { data: any; constructor(_: string, init: any) { this.data = init.data; } });
    run(bridge.injectedJavaScriptBeforeContentLoaded);
    bridge.ref.current = { injectJavaScript: run };

    const settle = () => act(async () => { await advanceClock(100); });
    const text = (node: HostNode | string): string => typeof node === 'string' ? node : node.children.map(text).join('');
    const button = (title: string) => findAll(app.container, 'Button').find((item) => text(item) === title)!;
    let connection: any;
    await act(async () => { connection = await window.tonhub.tonconnect.restoreConnection(); });
    return {
        // What the page was told when it was loaded
        connection: connection.event,
        // The answers the page gets are collected in the returned list
        sign: async (payload: any, id = '7') => {
            const answers: any[] = [];
            await act(async () => { window.tonhub.tonconnect.send({ method: 'signData', id, params: [JSON.stringify(payload)] }).then((answer: any) => { answers.push(answer); }); });
            await settle();
            return answers;
        },
        texts: () => findAll(app.container, 'Text').map(text),
        textProps: (value: string) => findAll(app.container, 'Text').find((item) => text(item) === value)!.props,
        press: (title: string) => act(async () => { button(title).props.press(); }),
        disabled: (title: string) => button(title).props.disabled,
        finishAuth: async (ok = true) => { await act(async () => { auth.splice(0).forEach((done) => done(ok)); }); await settle(); },
        wait: (ms: number) => act(async () => { await advanceClock(ms); }),
        select: (id: number) => act(async () => {
            stores.storage.set('app_state', JSON.stringify({ ...JSON.parse(stores.storage.getString('app_state')), selected: id - 1 }));
            setAppState(getAppState());
        }),
        switchToTestnet: () => act(async () => { setNetwork({ isTestnet: true }); }),
        // Changes the request the open screen holds
        changePayload: (change: any) => { Object.assign((navRef.getCurrentRoute()!.params as any).data.request.params[0], change); },
        routes: () => navRef.getRootState().routes.map((route: any) => route.name)
    };
}

beforeEach(() => {
    resetDevice();
    Object.values(stores).forEach((one) => one.clearAll());
    [asked, auth].forEach((list) => { list.length = 0; });
    network.mockClear();
    (globalThis as any).fetch = network;
    stores.storage.set('app_state', JSON.stringify({
        version: 2, selected: 0,
        addresses: [A, B].map((id) => ({ version: 'v5R1', address: address(id).toString(), publicKey: keys(id).publicKey.toString('base64'), secretKeyEnc: '', utilityKey: '' }))
    }));
    // Both accounts are connected to every app
    const ofApps = (value: (url: string) => any) => JSON.stringify(Object.fromEntries([URL, URL_WITH_PORT, LONG_URL].map((url) => [extensionKey(url), value(url)])));
    for (const id of [A, B]) {
        const injected = { type: 'injected', replyItems: [{ name: 'ton_addr', address: address(id).toRawString(), network: '-239', walletStateInit: '', publicKey: '' }] };
        stores.storagePersistence.set(`${address(id)}/connectConnectedApps`, ofApps(() => [injected]));
        stores.storagePersistence.set(`${address(id)}/tonconnect.extensions`, ofApps((url) => ({ date: 0, name: 'Example', url, iconUrl: '', autoConnectDisabled: false, manifestUrl: '' })));
    }
});
afterEach(async () => {
    expect(network).not.toHaveBeenCalled();
    await unmount?.();
    unmount = null;
    await closeApp();
});

describe('signData with a text', () => {
    it.each([
        ['a short one', 'Sign in to Example'],
        ['lines, other alphabets and an emoji', 'Вход в Example\n\nСумма: 1 000 ₽ ✓ 🐳\n  "nonce": \\u0041']
    ])('gives the page a signature it can verify: %s', async (_, text) => {
        const app = await launch();
        const answers = await app.sign({ type: 'text', text });
        expect(app.routes()).toEqual(['Page', 'TonConnectSign']);
        // The user sees the app and the exact text, and nothing happens before the button
        expect(app.texts()).toEqual(expect.arrayContaining(['Example', text]));
        expect([asked, answers]).toEqual([[], []]);

        await app.press('sign.action');
        expect(asked).toEqual([address(A).toRawString()]);
        expect(app.disabled('sign.action')).toBe(true);
        // The time is that of the approval, not of the request
        await app.wait(90 * 1000);
        const approvedAt = Math.floor(Date.now() / 1000);
        await app.finishAuth();

        expect(answers).toEqual([{
            id: '7',
            result: { signature: expect.any(String), timestamp: approvedAt, address: address(A).toRawString(), domain: 'dapp.example', payload: { type: 'text', text } }
        }]);
        expect(app.routes()).toEqual(['Page']);

        const { result } = answers[0];
        const { publicKey } = keys(A);
        expect(Buffer.from(result.signature, 'base64').length).toBe(64);
        expect(verifySignedText(result, publicKey)).toBe(true);
        // Every field is covered by the signature
        expect(verifySignedText(result, keys(B).publicKey)).toBe(false);
        for (const change of [
            { address: address(B).toRawString() }, { domain: 'other.example' }, { timestamp: result.timestamp + 1 }, { payload: { type: 'text' as const, text: `${text} ` } }
        ]) {
            expect(verifySignedText({ ...result, ...change }, publicKey)).toBe(false);
        }
    });

    it('is signed by the account the page is connected to when another one is selected under the screen', async () => {
        const app = await launch();
        const answers = await app.sign({ type: 'text', text: 'text' });
        await app.select(B);
        await app.press('sign.action');
        await app.finishAuth();
        expect(asked).toEqual([address(A).toRawString()]);
        expect(answers.map(({ result }) => result.address)).toEqual([address(A).toRawString()]);
        expect(verifySignedText(answers[0].result, keys(A).publicKey)).toBe(true);
    });

    it.each([
        ['a domain', URL, 'dapp.example'],
        ['a domain with a port', URL_WITH_PORT, 'port.example:8443'],
        ['a long domain with a port', LONG_URL, `${'a-long-label-of-a-domain.'.repeat(8)}example:8443`]
    ])('shows %s in full, next to the name of the app, and signs the same one', async (_, url, domain) => {
        const app = await launch(`${url}/page`);
        const answers = await app.sign({ type: 'text', text: 'text' });
        expect(app.texts().slice(0, 2)).toEqual(['Example', domain]);
        const { numberOfLines, ellipsizeMode } = app.textProps(domain);
        expect([numberOfLines, ellipsizeMode]).toEqual([undefined, undefined]);
        await app.press('sign.action');
        await app.finishAuth();
        expect(answers[0].result.domain).toBe(domain);
    });

    it.each([
        { type: 'binary', bytes: 'AQID' }, { type: 'cell', schema: 'payload#_ = Payload;', cell: 'te6cckEBAQEAAgAAAEysuc0=' }
    ])('shows the domain for a $type too', async (payload) => {
        const app = await launch(`${URL_WITH_PORT}/page`);
        await app.sign(payload);
        expect(app.texts()).toContain('port.example:8443');
    });

    it('names the domain with its port', async () => {
        const app = await launch(`${URL_WITH_PORT}/page`);
        const answers = await app.sign({ type: 'text', text: 'text' });
        await app.press('sign.action');
        await app.finishAuth();
        expect(answers[0].result.domain).toBe('port.example:8443');
        expect(verifySignedText(answers[0].result, keys(A).publicKey)).toBe(true);
    });

    it('may be tried again after a cancelled authentication, and is answered once', async () => {
        const app = await launch();
        const answers = await app.sign({ type: 'text', text: 'text' });
        await app.press('sign.action');
        await app.press('sign.action');
        await app.finishAuth(false);
        expect(asked.length).toBe(1);
        expect(answers).toEqual([]);
        expect(app.routes()).toEqual(['Page', 'TonConnectSign']);
        await app.press('sign.action');
        await app.finishAuth();
        expect(answers.length).toBe(1);
        expect(verifySignedText(answers[0].result, keys(A).publicKey)).toBe(true);
    });

    it('is rejected, not signed, by the cancel button', async () => {
        const app = await launch();
        const answers = await app.sign({ type: 'text', text: 'text' });
        await app.press('common.cancel');
        await app.wait(100);
        expect(asked).toEqual([]);
        expect(answers).toEqual([{ id: '7', error: { code: 300, message: 'Canceled by the user' } }]);
        expect(app.routes()).toEqual(['Page']);
    });
});

describe('signData that names an account or a network', () => {
    type App = Awaited<ReturnType<typeof launch>>;
    const MAINNET = '-239', TESTNET = '-3';
    const from = address(A).toRawString();
    const matching = { type: 'text', text: 'text', from, network: MAINNET };
    const spySign = () => jest.spyOn(nacl.sign, 'detached');
    let sign: ReturnType<typeof spySign>;

    beforeEach(() => {
        // The apps are connected on the testnet too: otherwise a switch is refused because the app is unknown there
        for (const id of [A, B]) {
            for (const name of ['connectConnectedApps', 'tonconnect.extensions']) {
                stores.storagePersistence.set(`${address(id).toString({ testOnly: true })}/${name}`, stores.storagePersistence.getString(`${address(id)}/${name}`));
            }
        }
        sign = spySign();
    });
    afterEach(() => { sign.mockRestore(); });

    const expectRejected = (app: App, answers: any[]) => {
        expect(sign).not.toHaveBeenCalled();
        // Told once, without a button being pressed for it
        expect(answers).toEqual([{ id: '7', error: { code: expect.any(Number), message: expect.any(String) } }]);
        expect(app.routes()).toEqual(['Page']);
    };

    it.each([
        ['both', { from, network: MAINNET }], ['the account only', { from }], ['the network only', { network: MAINNET }]
    ])('is signed when they are those of the signer: %s', async (_, extra) => {
        const payload = { type: 'text' as const, text: 'text', ...extra };
        const app = await launch();
        const answers = await app.sign(payload);
        await app.press('sign.action');
        expect(asked).toEqual([from]);
        expect(sign).not.toHaveBeenCalled();
        await app.finishAuth();
        expect(sign).toHaveBeenCalledTimes(1);
        sign.mockRestore();
        expect(answers).toEqual([{ id: '7', result: expect.objectContaining({ address: from, payload }) }]);
        expect(verifySignedText(answers[0].result, keys(A).publicKey)).toBe(true);
    });

    it('is signed on the testnet when it names the testnet', async () => {
        const app = await launch();
        const answers = await app.sign({ ...matching, network: TESTNET });
        await app.switchToTestnet();
        await app.press('sign.action');
        await app.finishAuth();
        expect(sign).toHaveBeenCalledTimes(1);
        expect(answers).toMatchObject([{ id: '7', result: { address: from } }]);
    });

    it.each([
        ['another account', { from: address(B).toRawString() }], ['another network', { network: TESTNET }]
    ])('is rejected without an authentication when it names %s', async (_, extra) => {
        const app = await launch();
        const answers = await app.sign({ ...matching, ...extra });
        await app.press('sign.action');
        await app.wait(100);
        expect(asked).toEqual([]);
        expectRejected(app, answers);
    });

    const changes: [string, (app: App) => unknown][] = [
        ['the account of the request changes', (app) => app.changePayload({ from: address(B).toRawString() })],
        ['the network of the request changes', (app) => app.changePayload({ network: TESTNET })],
        ['the app is switched to the testnet', (app) => app.switchToTestnet()]
    ];

    it.each(changes)('is rejected without an authentication when %s before the button', async (_, change) => {
        const app = await launch();
        const answers = await app.sign(matching);
        await change(app);
        await app.press('sign.action');
        await app.wait(100);
        expect(asked).toEqual([]);
        expectRejected(app, answers);
    });

    it.each(changes)('is rejected after the authentication when %s during it', async (_, change) => {
        const app = await launch();
        const answers = await app.sign(matching);
        await app.press('sign.action');
        expect(asked).toEqual([from]);
        await change(app);
        await app.finishAuth();
        expectRejected(app, answers);
    });
});
