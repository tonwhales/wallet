import { closeApp, correctPin, resetDevice } from '../../../utils/testing/lockHarness';
import { act } from 'react';
import { SolanaSubmission } from './transferCompletion';
import { findAll, render } from '../../../utils/testing/renderer';

// A Solana transfer that reaches the network while the app lock covers it.
// Real: the transfer screen, the lock screen and native-stack. Signing and sending are replaced

const sends: ((pending: any) => void)[] = [];
const failures: ((error: Error) => void)[] = [];
let isCurrent: (() => boolean) | undefined;
const send = (params?: { isCurrent?: () => boolean }) => new Promise((resolve, reject) => {
    isCurrent = params?.isCurrent;
    sends.push(resolve);
    failures.push(reject);
});
const register = jest.fn();
const track = jest.fn();
const hooks: any = {
    useTheme: () => ({}), useNetwork: () => ({ isTestnet: false }), useSolanaClients: () => ({}), useSolanaSelectedAccount: () => 'owner',
    useSolanaToken: () => null, useRegisterPendingSolana: () => register, useSolanaTransactionFromOrder: () => null,
    useCurrentAddress: () => ({ tonAddress: 'A' }), useForcedAvatarType: () => undefined
};
let transfer: any;
jest.doMock('../../../engine/hooks', () => hooks);
jest.doMock('../../../engine/hooks/holders/useHoldersProfile', () => ({ useHoldersProfile: () => ({}) }));
jest.doMock('./solanaTransferParams', () => ({ paramsToTransfer: () => transfer }));
jest.doMock('../utils/signAndSendSolanaOrder', () => ({ signAndSendSolanaOrder: send }));
jest.doMock('../utils/signAndSendSolanaTransaction', () => ({ signAndSendSolanaTransaction: send, signAndSendSolanaVersionedTransaction: send }));
jest.doMock('../../../components/secure/AuthWalletKeys', () => ({ updateLastAuthTimestamp: () => { }, useKeysAuth: () => ({}) }));
jest.doMock('../../../components/toast/ToastProvider', () => ({ ToastDuration: {}, useToaster: () => ({}) }));
jest.doMock('../../../components/styles', () => ({ Typography: {} }));
jest.doMock('../../../components/avatar/Avatar', () => ({ avatarColors: ['none'] }));
jest.doMock('../../../utils/copyText', () => ({}));
jest.doMock('../../../utils/solana/parseInstructions', () => ({}));
jest.doMock('../../../analytics/maestra', () => ({ trackMaestraSent: track }));
jest.doMock('../../../components/ScreenHeader', () => ({ ScreenHeader: 'ScreenHeader' }));
jest.doMock('../../../components/ItemGroup', () => ({ ItemGroup: 'ItemGroup' }));
jest.doMock('../../../components/roundButtonDisplays', () => ({ roundButtonDisplays: () => ({ default: {} }) }));
jest.doMock('../../../components/basic/PerfView', () => ({ PerfView: 'View' }));
jest.doMock('react-native-typography', () => ({ iOSUIKit: {} }));
jest.doMock('../../../components/address/AddressInputAvatar', () => ({ AddressInputAvatar: 'AddressInputAvatar' }));
jest.doMock('../../../components/address/SolanaWalletAddress', () => ({ SolanaWalletAddress: 'SolanaWalletAddress' }));
jest.doMock('../../solana/transfer/components/SolanaTransferFees', () => ({ SolanaTransferFees: 'SolanaTransferFees' }));
jest.doMock('../../solana/transfer/components/TransferInstructionView', () => ({ TransferInstructionView: 'TransferInstructionView' }));
jest.doMock('./SolanaTransactionAppHeader', () => ({ SolanaTransactionAppHeader: 'SolanaTransactionAppHeader' }));
jest.doMock('expo-status-bar', () => ({ StatusBar: 'StatusBar' }));
Object.assign(require('react-native'), { ScrollView: 'ScrollView', Pressable: 'Pressable' });

let unmount: (() => Promise<void>) | null = null;
beforeEach(() => {
    resetDevice();
    sends.length = failures.length = 0;
    register.mockReset();
    track.mockReset();
});
afterEach(async () => {
    await unmount?.();
    unmount = null;
    await closeApp();
});

describe.each([
    ['order', { order: { target: 'target', amount: 1n } }, ['Home']],
    ['versioned-instructions', { instructions: [], transaction: {} }, ['Home', 'Page']],
    ['instructions', { instructions: [], transaction: { feePayer: 'owner' } }, ['Home', 'Page']]
])('%s', (type, params, routes) => {
    async function launch(callback = jest.fn()) {
        transfer = { type, ...params };
        const { NavigationContainer, createNavigationContainerRef } = require('@react-navigation/native') as typeof import('@react-navigation/native');
        const { createNativeStackNavigator } = require('@react-navigation/native-stack') as typeof import('@react-navigation/native-stack');
        const { AppAuthFragment } = require('../../AppAuthFragment');
        const { SolanaTransferFragment } = require('./SolanaTransferFragment');
        const Stack = createNativeStackNavigator<any>();
        const navRef = createNavigationContainerRef<any>();
        const Blank = () => null;
        const app = await render(
            <NavigationContainer ref={navRef}>
                <Stack.Navigator initialRouteName={'Home'}>
                    <Stack.Screen name={'Home'} component={Blank} />
                    <Stack.Screen name={'OrderLink'} component={Blank} />
                    <Stack.Screen name={'Page'} component={Blank} />
                    <Stack.Screen name={'SolanaTransfer'} component={SolanaTransferFragment} options={{ presentation: 'modal' }} />
                    <Stack.Screen name={'AppAuth'} component={AppAuthFragment} options={{ presentation: 'fullScreenModal' }} />
                </Stack.Navigator>
            </NavigationContainer>
        );
        unmount = app.unmount;
        const open = (name: string) => act(async () => { navRef.navigate(name); });
        const names = () => navRef.getRootState().routes.map((route: any) => route.name);
        await open('Page');
        const request = (reply: typeof callback) => act(async () => { navRef.navigate('SolanaTransfer', { callback: reply }); });
        await request(callback);

        const button = () => findAll(app.container, 'Pressable').find(x => x.props.hitSlop === 0 && x.props.onPress)!;
        return {
            app, button, names, open, navRef, request,
            press: () => act(async () => { button().props.onPress(); }),
            back: () => act(async () => { navRef.goBack(); }),
            succeed: (index = 0) => act(async () => { sends[index]({ id: `result-${index}` }); }),
            fail: () => act(async () => { failures[0](Error('cancelled')); })
        };
    }

    it('shows only status actions after an uncertain submission and returns without signing again', async () => {
        const { UncertainPayment } = require('../../../engine/solana/paymentJournal');
        const alert = jest.spyOn(require('react-native').Alert, 'alert');
        try {
            const reply = jest.fn();
            const screen = await launch(reply);
            await screen.press();
            await act(async () => { failures[0](new UncertainPayment({ signature: 'original' }, true)); });
            expect(reply.mock.calls).toEqual([[false, null, true]]);
            const [title, , actions] = alert.mock.calls[0] as [string, string, any[]];
            expect(title).toBe('solana.checkingPayment');
            expect(actions.map(action => action.text)).toEqual(['common.done', 'solana.viewPayment']);
            await act(async () => { actions[0].onPress(); });
            expect(screen.names()).toEqual(routes);
            expect(sends).toHaveLength(1);
            expect(reply).toHaveBeenCalledTimes(1);
        } finally {
            alert.mockRestore();
        }
    });

    it.each(['locked', 'link after unlock', 'link without lock'])('finishes once with %s', async scenario => {
        const { app, button, names, open, navRef } = await launch();
        const confirm = button().props.onPress;
        await act(async () => { confirm(); });
        expect(button().props.disabled).toBe(true);
        if (scenario !== 'link without lock') {
            await open('AppAuth');
        }
        const unlock = async () => {
            await act(async () => { await findAll(app.container, 'PasscodeInput').pop()!.props.onEntered(correctPin); });
        };
        if (scenario === 'locked') {
            await act(async () => { sends[0]({ id: 'pending' }); });
            expect(names().slice(-1)).toEqual(['AppAuth']);
            await unlock();
            expect(names()).toEqual(routes);
            expect(sends).toHaveLength(1);
            return;
        }
        if (scenario === 'link after unlock') {
            await unlock();
        }
        await open('OrderLink');
        expect(names().slice(-2)).toEqual(['SolanaTransfer', 'OrderLink']);
        await act(async () => { sends[0]({ id: 'pending' }); });
        expect(names().slice(-1)).toEqual(['OrderLink']);
        await act(async () => { confirm(); });
        expect(sends).toHaveLength(1);
        await act(async () => { navRef.goBack(); });
        expect(names()).toEqual(routes);
    });

    it.each(['success', 'failure'])('waits for %s after dismissal', async outcome => {
        const reply = jest.fn();
        const screen = await launch(reply);
        await screen.press();
        await screen.back();
        expect(reply).not.toHaveBeenCalled();
        if (outcome === 'success') await screen.succeed();
        else await screen.fail();
        expect(reply.mock.calls).toEqual([outcome === 'success' ? [true, 'result-0'] : [false, null]]);
        expect(screen.names()).toEqual(['Home', 'Page']);
    });

    it('allows a failed attempt to be retried before dismissal', async () => {
        const reply = jest.fn();
        const screen = await launch(reply);
        await screen.press();
        await screen.fail();
        expect(reply).not.toHaveBeenCalled();
        await screen.press();
        await screen.succeed(1);
        expect(reply.mock.calls).toEqual([[true, 'result-1']]);
        expect(screen.names()).toEqual(routes);
    });

    it('cannot re-enter or lose navigation if the reply throws', async () => {
        let again: () => void;
        const reply = jest.fn(() => {
            again();
            throw Error('callback');
        });
        const screen = await launch(reply);
        again = screen.button().props.onPress;
        await screen.press();
        await screen.succeed();
        expect(reply.mock.calls).toEqual([[true, 'result-0']]);
        expect(sends).toHaveLength(1);
        expect(screen.names()).toEqual(routes);
    });

    it('keeps success when local registration fails', async () => {
        register.mockImplementationOnce(() => { throw Error('registration'); });
        const reply = jest.fn();
        const screen = await launch(reply);
        await screen.press();
        await screen.succeed();
        expect(register).toHaveBeenCalledTimes(1);
        expect(reply.mock.calls).toEqual([[true, 'result-0']]);
        expect(screen.names()).toEqual(routes);
    });

    if (type === 'order') {
        it('tells a pending send that the screen was left', async () => {
            const screen = await launch();
            await screen.press();
            expect(isCurrent!()).toBe(true);
            await screen.open('OrderLink');
            expect(isCurrent!()).toBe(true);
            await screen.back();
            await screen.back();
            expect(isCurrent!()).toBe(false);
            await screen.fail();
        });

        it('keeps registration and success when analytics fails', async () => {
            track.mockImplementationOnce(() => { throw Error('analytics'); });
            const reply = jest.fn();
            const screen = await launch(reply);
            await screen.press();
            await screen.succeed();
            expect(track).toHaveBeenCalledTimes(1);
            expect(register).toHaveBeenCalledTimes(1);
            expect(reply.mock.calls).toEqual([[true, 'result-0']]);
        });
    }

    it.each(['open', 'sending', 'failed', 'covered'])('isolates a reused route while A is %s', async phase => {
        const first = jest.fn(), second = jest.fn();
        const screen = await launch(first);
        const stale = screen.button().props.onPress;
        if (phase !== 'open') await screen.press();
        if (phase === 'covered') {
            await screen.open('OrderLink');
            await screen.succeed();
        }
        await screen.request(second);
        if (phase === 'sending') await screen.succeed();
        if (phase === 'failed') await screen.fail();
        expect(first.mock.calls).toEqual([phase === 'open' || phase === 'failed' ? [false, null] : [true, 'result-0']]);
        expect(screen.names()).toEqual(['Home', 'Page', 'SolanaTransfer']);
        expect(second).not.toHaveBeenCalled();
        expect(screen.button().props.disabled).toBeFalsy();
        await act(async () => { stale(); });
        const index = phase === 'open' ? 0 : 1;
        expect(sends).toHaveLength(index);
        await screen.press();
        await screen.succeed(index);
        expect(second.mock.calls).toEqual([[true, `result-${index}`]]);
        expect(first).toHaveBeenCalledTimes(1);
        expect(screen.names()).toEqual(routes);
    });
});

it('allows retry after cancellation and ignores overlapping and completed submissions', async () => {
    const submission = new SolanaSubmission();
    const send = jest.fn().mockRejectedValueOnce(new Error('cancelled')).mockResolvedValue({ id: 'sent' });
    await expect(submission.submit(send)).rejects.toThrow('cancelled');
    const pending = submission.submit(send);
    await expect(submission.submit(send)).resolves.toBeUndefined();
    await expect(pending).resolves.toEqual({ id: 'sent' });
    await expect(submission.submit(send)).resolves.toBeUndefined();
    expect(send).toHaveBeenCalledTimes(2);
});
