import { closeApp, correctPin, CoveredHandler, device, openApp, resetDevice } from '../utils/testing/lockHarness';
import { act } from 'react';

beforeEach(resetDevice);
afterEach(closeApp);

describe('the listener contract of React Navigation', () => {
    it('returns a function that unsubscribes, not a subscription with remove()', async () => {
        const app = await openApp();
        await app.navigate('Transfer');
        const listener = jest.fn();
        const unsubscribe = app.navRef.addListener('state', listener) as any;
        expect(typeof unsubscribe).toBe('function');
        expect(unsubscribe.remove).toBeUndefined();

        await app.navigate('Home');
        expect(listener).toHaveBeenCalledTimes(1);
        unsubscribe();
        await app.navigate('Transfer');
        expect(listener).toHaveBeenCalledTimes(1);
    });

    it('delivers the end of the native transition to the lock screen, which removes the blur', async () => {
        const app = await openApp();
        await app.navigate('AppAuth');
        device.blur.length = 0;
        const screen = app.screens().pop()!;
        await act(async () => { screen.props.onDisappear(); });
        expect(device.blur).toEqual([]);
        await act(async () => { screen.props.onAppear(); });
        expect(device.blur).toEqual([false]);
    });
});

describe('the lock on start (AppStartAuth)', () => {
    it('survives Android Back: the press leaves the app, not the lock', async () => {
        const app = await openApp({ initial: 'AppStartAuth' });
        await app.pressBack();
        await app.pressBack();
        expect(app.routes()).toEqual(['AppStartAuth']);
        expect(device.leftApp).toBe(2);
    });

    it('survives a wrong PIN and opens the wallet on the correct one', async () => {
        const app = await openApp({ initial: 'AppStartAuth' });
        await app.enterPin('000000');
        await app.pressBack();
        expect(app.routes()).toEqual(['AppStartAuth']);
        await app.enterPin(correctPin);
        expect(app.routes()).toEqual(['Home']);
    });

    it('survives cancelled biometrics and opens the wallet on successful ones', async () => {
        device.biometrics = 'in-use';
        const { SecureAuthenticationCancelledError } = require('../storage/walletKeys');
        device.loadKeysWithBiometrics = async () => { throw new SecureAuthenticationCancelledError(); };
        const app = await openApp({ initial: 'AppStartAuth' });
        await app.useBiometrics();
        await app.pressBack();
        expect(app.routes()).toEqual(['AppStartAuth']);

        device.loadKeysWithBiometrics = async () => { };
        await app.useBiometrics();
        expect(app.routes()).toEqual(['Home']);
    });
});

describe('the lock after a timeout (AppAuth)', () => {
    it('stays on a wrong PIN and on cancelled biometrics', async () => {
        device.biometrics = 'in-use';
        const { SecureAuthenticationCancelledError } = require('../storage/walletKeys');
        device.loadKeysWithBiometrics = async () => { throw new SecureAuthenticationCancelledError(); };
        const app = await openApp();
        await app.navigate('AppAuth');
        await app.useBiometrics();
        await app.enterPin('000000');
        expect(app.routes()).toEqual(['Home', 'AppAuth']);
    });

    // native-stack leaves Back to JS on Android: no native dismissal by button or gesture
    it('gives the native side no way of its own to dismiss it', async () => {
        const app = await openApp();
        await app.navigate('AppAuth');
        expect(app.screens().pop()!.props).toMatchObject({
            stackPresentation: 'fullScreenModal', gestureEnabled: false, nativeBackButtonDismissalEnabled: false
        });
    });

    // Such a screen answers the press before NavigationContainer and hides that the lock has no
    // handler of its own
    it('stays on Back while a screen under it consumes the press', async () => {
        const app = await openApp({ covered: 'consumes' });
        await app.navigate('Transfer');
        await app.navigate('AppAuth');
        await app.pressBack();
        await app.pressBack();
        expect(app.routes()).toEqual(['Home', 'Transfer', 'AppAuth']);
        expect(device.leftApp).toBe(0);
    });

});

// Shows that the harness delivers a press as the app does, so a lock that stays is not an artefact
describe('Back outside the lock', () => {
    it('closes an ordinary screen, then leaves the app', async () => {
        const app = await openApp({ covered: 'passes' });
        await app.navigate('Transfer');
        await app.pressBack();
        expect(app.routes()).toEqual(['Home']);
        expect(device.leftApp).toBe(0);
        await app.pressBack();
        expect(app.routes()).toEqual(['Home']);
        expect(device.leftApp).toBe(1);
    });
});

describe('AppAuth is removed cleanly after successful authentication', () => {
    it('by PIN', async () => {
        const app = await openApp();
        await app.navigate('Transfer');
        await app.navigate('AppAuth');
        await app.enterPin(correctPin);
        expect(app.routes()).toEqual(['Home', 'Transfer']);
    });

    it('by biometrics', async () => {
        device.biometrics = 'in-use';
        const app = await openApp();
        await app.navigate('AppAuth');
        await app.useBiometrics();
        expect(app.routes()).toEqual(['Home']);
    });

    it('leaving no app state listener behind', async () => {
        const app = await openApp();
        await app.navigate('AppAuth');
        expect(device.appStateListeners.size).toBe(1);
        await app.enterPin(correctPin);
        expect(device.appStateListeners.size).toBe(0);
    });
});

describe('an unauthenticated session stays locked on Android Back', () => {
    it.each<CoveredHandler>(['none', 'passes', 'goes back'])('when the handler of the screen under the lock: %s', async (covered) => {
        const app = await openApp({ covered });
        await app.navigate('Transfer');
        await app.navigate('AppAuth');
        await app.pressBack();
        expect(app.routes()).toEqual(['Home', 'Transfer', 'AppAuth']);
    });

    it('when the screen under the lock registers its handler after the lock', async () => {
        const app = await openApp({ covered: 'goes back' });
        await app.navigate('Transfer');
        await app.navigate('AppAuth');
        await app.updateCovered();
        await app.pressBack();
        expect(app.routes()).toEqual(['Home', 'Transfer', 'AppAuth']);
    });

    it('after a wrong PIN', async () => {
        const app = await openApp();
        await app.navigate('AppAuth');
        await app.enterPin('000000');
        expect(app.routes()).toEqual(['Home', 'AppAuth']);
        await app.pressBack();
        expect(app.routes()).toEqual(['Home', 'AppAuth']);
    });
});

describe('leaving the lock', () => {
    it('clears the privacy overlay exception after PIN entry and replays the pending link once', async () => {
        const app = await openApp();
        await app.navigate('AppAuth');
        await app.enterPin(correctPin);
        expect(device.authenticating).toBe(false);
        expect(device.openedLinks).toBe(1);
    });

    it.each(['Home', 'AppStartAuth'])('only permits explicitly confirmed logout from %s', async initial => {
        const app = await openApp({ initial });
        if (initial === 'Home') await app.navigate('AppAuth');
        for (let i = 0; i < 5; i++) await app.enterPin('000000');
        const locked = app.routes();
        await app.logout(false);
        await app.pressBack();
        expect(device.resets).toBe(0);
        expect(app.routes()).toEqual(locked);
        await app.logout(true);
        expect(app.routes()).toEqual(['Welcome']);
        expect(device.resets).toBe(1);
        expect(device.openedLinks).toBe(0);
    });

    it.each(['Home', 'AppStartAuth'])('rejects unsolicited route replacement from %s', async initial => {
        const app = await openApp({ initial });
        if (initial === 'Home') await app.navigate('AppAuth');
        const locked = app.routes();
        await act(async () => { app.navRef.reset({ index: 0, routes: [{ name: 'Home' }] }); });
        expect(app.routes()).toEqual(locked);
    });
});

describe('overlapping navigation', () => {
    it.each(['Home', 'AppStartAuth'])('keeps the lock in front of late navigation from %s', async initial => {
        const app = await openApp({ initial });
        if (initial === 'Home') await app.navigate('AppAuth');
        const locked = app.routes();
        await app.navigate('Transfer');
        expect(app.routes()).toEqual(locked);
        await app.enterPin(correctPin);
        expect(app.routes()).toEqual(['Home']);
    });

    it('does not dispatch another Back for a late biometric result', async () => {
        device.biometrics = 'in-use';
        let resolve!: () => void;
        device.loadKeysWithBiometrics = () => new Promise<void>(done => { resolve = done; });
        const app = await openApp();
        await app.navigate('Transfer');
        await app.navigate('AppAuth');
        await act(async () => {
            const biometric = app.startBiometrics();
            await app.submitPin(correctPin);
            resolve();
            await biometric;
        });
        expect(app.routes()).toEqual(['Home', 'Transfer']);
        expect(device.openedLinks).toBe(1);
    });
});

it('does not erase data or leave the lock dismissible if another route vetoes logout', async () => {
    const app = await openApp();
    await app.navigate('Transfer');
    await app.navigate('AppAuth');
    for (let i = 0; i < 5; i++) await app.enterPin('000000');
    device.vetoReset = true;
    await app.logout(true);
    await app.pressBack();
    expect(device.resets).toBe(0);
    expect(device.alerts).toBe(1);
    expect(app.routes()).toEqual(['Home', 'Transfer', 'AppAuth']);
    device.vetoReset = false;
    await app.enterPin(correctPin);
    expect(app.routes()).toEqual(['Home', 'Transfer']);
});
