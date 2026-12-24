import { closeApp, correctPin, resetDevice } from '../utils/testing/lockHarness';
import { act, useSyncExternalStore } from 'react';
import { advanceClock } from '../utils/testing/clock';
import { findAll, render } from '../utils/testing/renderer';

// A required update that interrupts the TonConnect signData modal.
// Real: ForceUpdateGate with its version check, TonConnectSignFragment, the lock screen and native-stack.
// Replaced on top of lockHarness: the server config, authentication, the bridge and native views.
// Nothing is signed or encrypted: the signature and the session are placeholders

type Deferred = { promise: Promise<any>, resolve: (value?: any) => void };
const deferred = (): Deferred => {
    let resolve: (value?: any) => void = () => { };
    return { promise: new Promise((done) => { resolve = done; }), resolve };
};
const { Address } = require('@ton/core') as typeof import('@ton/core');
const signer = { address: new Address(0, Buffer.alloc(32, 1)) };
const KEYS = { keyPair: { secretKey: [] } };
const SESSION = { name: 'the session of the request' };
const config = { minimal: '1.0.0', listeners: new Set<() => void>() };
const bridge = { sent: [] as any[], delivery: null as Deferred | null };
let auth: Deferred;

jest.doMock('../engine/hooks', () => ({
    useNetwork: () => ({ isTestnet: false }), useTheme: () => ({}),
    useSelectedAccount: () => signer, useDeleteActiveRemoteRequests: () => () => { }
}));
jest.doMock('../engine/hooks/useAppVersionsConfig', () => ({
    useAppVersionsConfirmed: () => true,
    useAppVersionsConfig: () => {
        const minimal = useSyncExternalStore((onChange) => { config.listeners.add(onChange); return () => config.listeners.delete(onChange); }, () => config.minimal);
        const platform = { minimal, critical: '1.0.0', latest: '2.5.46', url: 'store://' };
        return { isSuccess: true, data: { ios: platform, android: platform } };
    }
}));
jest.doMock('../engine/hooks/support/useSupportAuth', () => ({ useIntercomLoginRetry: () => async () => true, useSupportAuthState: () => true }));
jest.doMock('../engine/hooks/dapps/usePrepareConnectSignRequest', () => ({}));
jest.doMock('../engine/hooks/dapps/useUpdatePendingRequests', () => ({ useRemovePendingRequest: () => () => { } }));
// The account checks have specs of their own: here the owner is always the account of the request
jest.doMock('../engine/tonconnect/requestOwner', () => ({ findRequestSigner: (owner: any) => owner?.account === 'A' ? signer : null }));
jest.doMock('../engine/tonconnect/utils', () => ({ createCellHash: () => [], createTextBinaryHash: () => [] }));
jest.doMock('../engine/utils/extractDomain', () => ({ extractDomain: () => 'dapp' }));
jest.doMock('../engine/api/sendTonConnectResponse', () => ({
    sendTonConnectResponse: async (message: any) => { bridge.sent.push(message); await bridge.delivery?.promise; }
}));
jest.doMock('@tonconnect/protocol', () => ({ Base64: { encode: () => 'signature' }, SIGN_DATA_ERROR_CODES: { USER_REJECTS_ERROR: 300 }, SessionCrypto: class { } }));
const sign = jest.fn(() => []);
jest.doMock('tweetnacl', () => ({ sign: { detached: sign } }));
jest.doMock('../components/secure/AuthWalletKeys', () => ({ updateLastAuthTimestamp: () => { }, useKeysAuth: () => ({ authenticate: () => auth.promise }) }));
jest.doMock('./toast/ToastProvider', () => ({ useToaster: () => ({ show: () => { } }) }));
jest.doMock('./RoundButton', () => ({ RoundButton: 'RoundButton' }));
jest.doMock('./ScreenHeader', () => ({ ScreenHeader: 'ScreenHeader' }));
jest.doMock('./WImage', () => ({ WImage: 'WImage' }));
jest.doMock('./styles', () => ({ Typography: {} }));
jest.doMock('../analytics/mixpanel', () => ({ MixpanelEvent: {}, trackEvent: () => { } }));
jest.doMock('react-native-modal', () => 'Modal');
jest.doMock('@intercom/intercom-react-native', () => ({ __esModule: true, default: {}, Space: {} }));
jest.doMock('expo-application', () => ({ nativeApplicationVersion: '2.5.45' }));
jest.doMock('expo-status-bar', () => ({ StatusBar: 'StatusBar' }));
jest.doMock('expo-image', () => ({ Image: 'Image' }));
Object.assign(require('react-native'), { ScrollView: 'ScrollView' });

let unmount: (() => Promise<void>) | null = null;

async function openRequest({ callback }: { callback?: (response: any) => void } = {}) {
    const { NavigationContainer, createNavigationContainerRef } = require('@react-navigation/native') as typeof import('@react-navigation/native');
    const { createNativeStackNavigator } = require('@react-navigation/native-stack') as typeof import('@react-navigation/native-stack');
    const { ForceUpdateGate } = require('./ForceUpdateGate') as typeof import('./ForceUpdateGate');
    const { TonConnectSignFragment } = require('../fragments/secure/dapps/TonConnectSignFragment');
    const { AppAuthFragment } = require('../fragments/AppAuthFragment');
    const Stack = createNativeStackNavigator<any>();
    const navRef = createNavigationContainerRef<any>();
    const Screen = () => null;
    const app = await render(
        <>
            <NavigationContainer ref={navRef}>
                <Stack.Navigator initialRouteName={'Home'}>
                    <Stack.Screen name={'Home'} component={Screen} />
                    <Stack.Screen name={'Other'} component={Screen} />
                    <Stack.Screen name={'TonConnectSign'} component={TonConnectSignFragment} options={{ presentation: 'modal' }} />
                    <Stack.Screen name={'AppAuth'} component={AppAuthFragment} options={{ presentation: 'fullScreenModal' }} />
                </Stack.Navigator>
            </NavigationContainer>
            <ForceUpdateGate ready={true} navRef={navRef} />
        </>
    );
    unmount = app.unmount;
    const navigate = (name: string, params?: any) => act(async () => { navRef.navigate(name, params); });
    const button = (title: string) => findAll(app.container, 'RoundButton').find((b) => b.props.title === title)!.props;
    await navigate('TonConnectSign', {
        callback,
        data: { owner: { account: 'A' }, sessionCrypto: SESSION, app: { url: 'https://dapp', name: 'dapp' }, request: { id: '1', from: 'client', params: [{ type: 'text', text: 'x' }] } }
    });
    return {
        navigate,
        routes: () => navRef.getRootState().routes.map((route: any) => route.name),
        dialogVisible: () => findAll(app.container, 'Modal').some((modal) => modal.props.isVisible),
        requireVersion: async (minimal: string) => {
            await act(async () => { config.minimal = minimal; config.listeners.forEach((listener) => listener()); });
            await act(async () => { await advanceClock(500); });
        },
        pressSign: () => act(async () => { void button('sign.action').action(); }),
        pressCancel: () => act(async () => { button('common.cancel').onPress(); }),
        finish: (step: Deferred, value?: any) => act(async () => { step.resolve(value); await advanceClock(100); }),
        enterPin: async () => {
            await act(async () => { await findAll(app.container, 'PasscodeInput').pop()!.props.onEntered(correctPin); });
            await act(async () => { await advanceClock(500); });
        }
    };
}
const answers = () => bridge.sent.map(({ response }) => response.error ? 'rejection' : 'signature');

beforeEach(() => {
    resetDevice();
    sign.mockClear();
    config.minimal = '1.0.0';
    bridge.sent.length = 0;
    bridge.delivery = null;
    auth = deferred();
});
afterEach(async () => {
    await unmount?.();
    unmount = null;
    await closeApp();
});

describe('a required update over the signData modal', () => {
    it('closes the modal, shows the dialog and rejects once', async () => {
        const app = await openRequest();
        expect(app.dialogVisible()).toBe(false);
        await app.requireVersion('2.5.46');
        expect(app.routes()).toEqual(['Home']);
        expect(app.dialogVisible()).toBe(true);
        expect(answers()).toEqual(['rejection']);
    });

    it('rejects with the session of the request, the only one the dApp can read', async () => {
        const app = await openRequest();
        await app.requireVersion('2.5.46');
        expect(bridge.sent[0].sessionCrypto).toBe(SESSION);
    });

    it('does not sign when biometrics succeed after the modal is gone', async () => {
        const app = await openRequest();
        await app.pressSign();
        await app.requireVersion('2.5.46');
        await app.finish(auth, KEYS);
        expect(sign).not.toHaveBeenCalled();
        expect(answers()).toEqual(['rejection']);
        expect(app.dialogVisible()).toBe(true);
    });

    it('gives an in-app dApp one answer in the same case', async () => {
        const callback = jest.fn();
        const app = await openRequest({ callback });
        await app.pressSign();
        await app.requireVersion('2.5.46');
        await app.finish(auth, KEYS);
        expect(sign).not.toHaveBeenCalled();
        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback.mock.calls[0][0].error).toBeDefined();
    });

    it('does not reject while the signature is being delivered', async () => {
        bridge.delivery = deferred();
        const app = await openRequest();
        await app.pressSign();
        await app.finish(auth, KEYS);
        await app.requireVersion('2.5.46');
        await app.finish(bridge.delivery);
        expect(answers()).toEqual(['signature']);
    });

    it('does not close another screen when the delivery ends after the update is lifted', async () => {
        bridge.delivery = deferred();
        const app = await openRequest();
        await app.pressSign();
        await app.finish(auth, KEYS);
        await app.requireVersion('2.5.46');
        await app.requireVersion('1.0.0');
        await app.navigate('Other');
        await app.finish(bridge.delivery);
        expect(app.routes()).toEqual(['Home', 'Other']);
    });

    it('waits for the PIN when the lock covers the modal, then shows the dialog', async () => {
        const app = await openRequest();
        await app.pressSign();
        await app.navigate('AppAuth');
        await app.requireVersion('2.5.46');
        await app.finish(auth, KEYS);
        expect(app.routes()).toEqual(['Home', 'TonConnectSign', 'AppAuth']);
        expect(app.dialogVisible()).toBe(false);
        await app.enterPin();
        expect(app.routes()).toEqual(['Home']);
        expect(app.dialogVisible()).toBe(true);
        expect(answers()).toEqual(['signature']);
    });
});

describe('the signData modal without an update', () => {
    it('closes after the PIN when signing has finished under the lock', async () => {
        const app = await openRequest();
        await app.pressSign();
        await app.navigate('AppAuth');
        await app.finish(auth, KEYS);
        expect(app.routes()).toEqual(['Home', 'TonConnectSign', 'AppAuth']);
        await app.enterPin();
        expect(app.routes()).toEqual(['Home']);
        expect(answers()).toEqual(['signature']);
    });

    it('does not deliver an old approval to a reused signing route', async () => {
        const app = await openRequest();
        await app.pressSign();
        await app.navigate('TonConnectSign', {
            data: { sessionCrypto: SESSION, app: { url: 'https://dapp', name: 'dapp' },
                request: { id: '2', from: 'client', params: [{ type: 'text', text: 'y' }] } }
        });
        await app.finish(auth, KEYS);
        expect(sign).not.toHaveBeenCalled();
        expect(answers()).toEqual(['rejection']);
        expect(app.routes()).toEqual(['Home', 'TonConnectSign']);
        await app.pressCancel();
        expect(bridge.sent.map(({ response }) => response.id)).toEqual(['1', '2']);
    });

    it('ignores a second approval while authentication is pending', async () => {
        const app = await openRequest();
        await app.pressSign();
        await app.pressSign();
        await app.finish(auth, KEYS);
        expect(sign).toHaveBeenCalledTimes(1);
        expect(answers()).toEqual(['signature']);
    });

    it('signs once and closes', async () => {
        const app = await openRequest();
        await app.pressSign();
        await app.finish(auth, KEYS);
        expect(app.routes()).toEqual(['Home']);
        expect(answers()).toEqual(['signature']);
    });

    it('rejects once on Cancel', async () => {
        const app = await openRequest();
        await app.pressCancel();
        expect(app.routes()).toEqual(['Home']);
        expect(answers()).toEqual(['rejection']);
    });
});
