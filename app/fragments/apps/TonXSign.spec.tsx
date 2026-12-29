import { closeApp, correctPin, resetDevice } from '../../utils/testing/lockHarness';
import { act, forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { Address, beginCell, Cell } from '@ton/core';
import { advanceClock } from '../../utils/testing/clock';
import { findAll, render } from '../../utils/testing/renderer';

// The 'sign' method of a 'ton-x' app: whose key signs, and what the page is told.
// Real: AppComponent, the injected script, useInjectEngine, SignFragment, the account state, the lock and
// native-stack.
// Replaced: the web view (the injected script runs against a plain window), storages, native views, useKeysAuth
// and safeSign, whose stub returns the number of the account. Nothing is signed

const kv = () => {
    const values = new Map<string, any>();
    const get = (key: string) => values.get(key);
    return { getBoolean: get, getString: get, getNumber: get, set: (key: string, value: any) => { values.set(key, value); }, delete: (key: string) => { values.delete(key); }, clearAll: () => values.clear() };
};
const stores = { storage: kv(), sharedStoragePersistence: kv(), storagePersistence: kv(), storageQuery: kv() };
const URL = 'https://dapp.example/';
const A = 1, B = 2;
const address = (id: number) => new Address(0, Buffer.alloc(32, id));
const actual = (path: string) => jest.doMock(path, () => jest.requireActual(path));
// Accounts that signed, and the ends of the authentications that were started
const signed: number[] = [];
const auth: ((ok: boolean) => void)[] = [];
let page: any;
let view: any;

jest.doMock('@ton/core', () => ({ ...jest.requireActual('@ton/core'), safeSign: (_: Cell, key: Buffer) => { signed.push(key[0]); return Buffer.alloc(64, key[0]); } }));
jest.doMock('../../storage/storage', () => stores);
jest.doMock('../../storage', () => ({}));
actual('../../storage/appState');
jest.doMock('../../engine/clients', () => ({}));
jest.doMock('../../engine/hooks/staking/useEthena', () => ({ useEthena: () => ({}) }));
jest.doMock('../../engine/effects/onAccountTouched', () => ({ onAccountTouched: () => { } }));
jest.doMock('../../utils/solana/address', () => ({ solanaAddressFromPublicKey: () => 'none' }));
jest.doMock('../../components/WebViewPreloaderContext', () => ({ useWebViewPreloader: () => ({ clearWebViewLocalStorage: () => { } }) }));
jest.doMock('../../components/secure/AuthWalletKeys', () => ({
    updateLastAuthTimestamp: () => { },
    useKeysAuth: () => ({
        authenticate: async (style: any) => {
            const { getCurrentAddress } = require('../../storage/appState');
            // Like the real one, without an account it takes the one selected at the start
            const account = style?.selectedAccount ?? getCurrentAddress();
            if (!await new Promise<boolean>((resolve) => { auth.push(resolve); })) throw Error('cancelled');
            return { keyPair: { secretKey: account.publicKey } };
        }
    })
}));
jest.doMock('../../engine/contractFromPublicKey', () => ({ walletConfigFromContract: () => ({}), contractFromPublicKey: () => ({}) }));
jest.doMock('../../engine/utils/createDomainSignature', () => ({ createDomainSignature: () => ({ subkey: {} }) }));
jest.doMock('../../engine/types', () => ({ WalletVersions: { v4R2: 'v4R2', v5R1: 'v5R1' } }));
jest.doMock('../../engine/hooks', () => ({ useNetwork: () => ({ isTestnet: false }), useTheme: () => ({}), useBounceableWalletFormat: () => [true] }));
jest.doMock('../../analytics/mixpanel', () => ({ MixpanelEvent: {}, trackEvent: () => { }, useTrackEvent: () => { } }));
jest.doMock('../../components/ScreenHeader', () => ({ ScreenHeader: 'ScreenHeader' }));
jest.doMock('../../components/RoundButton', () => ({ RoundButton: 'RoundButton' }));
jest.doMock('../../utils/generateAppLink', () => ({}));
jest.doMock('../../utils/link-navigator/useLinkNavigator', () => ({ useLinkNavigator: () => () => { } }));
jest.doMock('../../utils/url/resolveUrl', () => ({}));
jest.doMock('./components/protect/protectNavigation', () => ({}));
jest.doMock('../../../assets/ic_more.svg', () => 'Icon');
jest.doMock('@assets/ic-more.png', () => 'Icon', { virtual: true });
jest.doMock('expo-application', () => ({}));
jest.doMock('expo-status-bar', () => ({ StatusBar: 'StatusBar' }));
jest.doMock('react-native-reanimated', () => ({ __esModule: true, default: { View: 'View' } }));
jest.doMock('react-native-context-menu-view', () => ({ __esModule: true, default: 'ContextMenu' }));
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
Object.assign(require('react-native'), { ActivityIndicator: 'ActivityIndicator', Image: 'Image' });

let unmount: (() => Promise<void>) | null = null;

async function launch() {
    const { NavigationContainer, createNavigationContainerRef } = require('@react-navigation/native') as typeof import('@react-navigation/native');
    const { createNativeStackNavigator } = require('@react-navigation/native-stack') as typeof import('@react-navigation/native-stack');
    const { RecoilRoot } = require('recoil') as typeof import('recoil');
    const { AppComponent } = require('./components/AppComponent');
    const { useInjectEngine } = require('./components/inject/useInjectEngine');
    const { SignFragment } = require('../secure/SignFragment');
    const { AppAuthFragment } = require('../AppAuthFragment');
    const { useSetAppState } = require('../../engine/hooks/appstate/useSetAppState');
    const { getAppState } = require('../../storage/appState') as typeof import('../../storage/appState');
    const Stack = createNativeStackNavigator<any>();
    const navRef = createNavigationContainerRef<any>();
    let updateAppState: any;
    let unbound: any;
    const Home = () => {
        updateAppState = useSetAppState();
        unbound = useInjectEngine('dapp.example', 'dapp', false, URL, null);
        return null;
    };
    const App = () => <AppComponent endpoint={URL} title={'dapp'} />;
    const Other = () => null;
    const app = await render(
        <RecoilRoot>
            <NavigationContainer ref={navRef}>
                <Stack.Navigator initialRouteName={'Home'}>
                    <Stack.Screen name={'Home'} component={Home} />
                    <Stack.Screen name={'App'} component={App} />
                    <Stack.Screen name={'Other'} component={Other} />
                    <Stack.Screen name={'Sign'} component={SignFragment} options={{ presentation: 'modal' }} />
                    <Stack.Screen name={'AppAuth'} component={AppAuthFragment} options={{ presentation: 'fullScreenModal' }} />
                </Stack.Navigator>
            </NavigationContainer>
        </RecoilRoot>
    );
    unmount = app.unmount;
    const settle = () => act(async () => { await advanceClock(100); });
    const navigate = async (name: string) => { await act(async () => { navRef.navigate(name); }); await settle(); };
    const args = (text: string) => {
        const cell = (value: string) => beginCell().storeBuffer(Buffer.from(value)).endCell().toBoc().toString('base64');
        return { network: 'mainnet', textCell: cell(text), payloadCell: cell('payload') };
    };
    await navigate('App');
    return {
        navigate,
        goBack: async () => { await act(async () => { navRef.goBack(); }); await settle(); },
        // The answers the page gets are collected in the returned list: the account that signed, or the refusal
        sign: async (text = 'text') => {
            const answers: (number | string)[] = [];
            await act(async () => {
                page.call('sign', args(text), ({ type, data }: any) => {
                    answers.push(type !== 'ok' ? 'error' : data.result ? Cell.fromBase64(data.result).beginParse().loadUint(8) : data.state);
                });
            });
            await settle();
            return answers;
        },
        signUnbound: () => unbound.execute({ name: 'sign', args: args('text') }),
        texts: () => findAll(app.container, 'Text').flatMap(({ children }) => children),
        confirm: async () => { await act(async () => { void findAll(app.container, 'RoundButton').pop()!.props.action(); }); await settle(); },
        finishAuth: async (ok = true) => { await act(async () => { auth.splice(0).forEach((done) => done(ok)); }); await settle(); },
        // As a link does, also one that the lock refuses to navigate
        select: (id: number) => act(async () => { updateAppState({ ...getAppState(), selected: id - 1 }, false); }),
        enterPin: async () => { await act(async () => { await findAll(app.container, 'PasscodeInput').pop()!.props.onEntered(correctPin); }); await settle(); },
        reload: () => act(async () => { view.reload(); }),
        routes: () => navRef.getRootState().routes.map((route: any) => route.name)
    };
}

beforeEach(() => {
    resetDevice();
    Object.values(stores).forEach((one) => one.clearAll());
    [signed, auth].forEach((list) => { list.length = 0; });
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

describe('controls', () => {
    it('signs with the account of the page, which is told so once', async () => {
        const app = await launch();
        const answers = await app.sign();
        expect(app.routes()).toEqual(['Home', 'App', 'Sign']);
        await app.confirm();
        await app.finishAuth();
        expect(signed).toEqual([A]);
        expect(answers).toEqual([A]);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it.each(['the screen', 'the authentication'])('rejects when the user closes %s, and the page may ask again', async (what) => {
        const app = await launch();
        const before = await app.sign();
        if (what === 'the screen') {
            await app.goBack();
        } else {
            await app.confirm();
            await app.finishAuth(false);
        }
        expect(before).toEqual(['rejected']);
        expect(app.routes()).toEqual(['Home', 'App']);
        const after = await app.sign();
        await app.confirm();
        await app.finishAuth();
        expect(after).toEqual([A]);
    });
});

describe('another account', () => {
    it('does not sign when it was selected before the page asked', async () => {
        const app = await launch();
        await app.select(B);
        const answers = await app.sign();
        expect(app.routes()).toEqual(['Home', 'App']);
        expect(answers).toEqual(['rejected']);
        // Back on A the same page works again
        await app.select(A);
        const again = await app.sign();
        await app.confirm();
        await app.finishAuth();
        expect(signed).toEqual([A]);
        expect(again).toEqual([A]);
    });

    it('does not sign when it is selected while the screen is open', async () => {
        const app = await launch();
        const answers = await app.sign();
        await app.select(B);
        await app.confirm();
        const asked = auth.length;
        await app.finishAuth();
        expect(signed).toEqual([]);
        expect(answers).toEqual(['rejected']);
        // Refused before the user is asked to authenticate
        expect(asked).toBe(0);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('stops the signature when it is selected during authentication, and leaves the screen of the link open', async () => {
        const app = await launch();
        const answers = await app.sign();
        await app.confirm();
        await app.select(B);
        await app.navigate('Other');
        await app.finishAuth();
        expect(signed).toEqual([]);
        expect(answers).toEqual(['rejected']);
        expect(app.routes()).toEqual(['Home', 'App', 'Sign', 'Other']);
        await app.goBack();
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('stops the signature when it was selected under the lock, which stays', async () => {
        const app = await launch();
        const answers = await app.sign();
        await app.confirm();
        await app.navigate('AppAuth');
        await app.select(B);
        await app.finishAuth();
        expect(app.routes()).toEqual(['Home', 'App', 'Sign', 'AppAuth']);
        await app.enterPin();
        expect(signed).toEqual([]);
        expect(answers).toEqual(['rejected']);
        expect(app.routes()).toEqual(['Home', 'App']);
    });
});

describe('closing', () => {
    it.each([true, false])('during authentication signs nothing and does not close the page (authenticated: %s)', async (ok) => {
        const app = await launch();
        const answers = await app.sign();
        await app.confirm();
        await app.goBack();
        await app.finishAuth(ok);
        expect(signed).toEqual([]);
        expect(answers).toEqual(['rejected']);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('happens after the lock when the signature was made under it', async () => {
        const app = await launch();
        const answers = await app.sign();
        await app.confirm();
        await app.navigate('AppAuth');
        await app.finishAuth();
        expect(answers).toEqual([A]);
        expect(app.routes()).toEqual(['Home', 'App', 'Sign', 'AppAuth']);
        await app.enterPin();
        expect(app.routes()).toEqual(['Home', 'App']);
        expect(signed).toEqual([A]);
    });
});

describe('repeated and late', () => {
    it('is signed once when it is confirmed twice', async () => {
        const app = await launch();
        const answers = await app.sign();
        await app.confirm();
        await app.confirm();
        await app.finishAuth();
        expect(signed).toEqual([A]);
        expect(answers).toEqual([A]);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('shows the last request, and rejects the one before it', async () => {
        const app = await launch();
        const first = await app.sign('first');
        const second = await app.sign('second');
        expect(first).toEqual(['rejected']);
        expect(app.texts()).toContain('second');
        expect(app.texts()).not.toContain('first');
        await app.confirm();
        await app.finishAuth();
        expect(signed).toEqual([A]);
        expect(second).toEqual([A]);
    });

    it.each([true, false])('neither signs nor closes the last request with the authentication for the one before it (authenticated: %s)', async (ok) => {
        const app = await launch();
        const first = await app.sign('first');
        await app.confirm();
        const second = await app.sign('second');
        await app.finishAuth(ok);
        expect(signed).toEqual([]);
        expect([first, second]).toEqual([['rejected'], []]);
        expect(app.routes()).toEqual(['Home', 'App', 'Sign']);
    });

    it('does not sign after a reload during authentication even without a replacement request', async () => {
        const app = await launch();
        await app.sign('before');
        await app.confirm();
        await app.reload();
        await app.finishAuth();
        expect(signed).toEqual([]);
        expect(app.routes()).toEqual(['Home', 'App']);
    });

    it('does not answer a request of the page that was loaded after it', async () => {
        const app = await launch();
        const before = await app.sign('before');
        await app.confirm();
        await app.reload();
        const after = await app.sign('after');
        await app.finishAuth();
        expect([before, after]).toEqual([[], []]);
        expect(signed).toEqual([]);
        await app.confirm();
        await app.finishAuth();
        expect(after).toEqual([A]);
    });
});

it('an engine that does not know the account of its page opens nothing to sign', async () => {
    const app = await launch();
    const answer = await Promise.race([app.signUnbound(), advanceClock(100)]);
    expect(answer).toEqual({ type: 'error', message: 'Unknown account of the page' });
    expect(app.routes()).toEqual(['Home', 'App']);
});
