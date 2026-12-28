import { closeApp, correctPin, resetDevice } from '../../../utils/testing/lockHarness';
import { act } from 'react';
import { SolanaSubmission } from './transferCompletion';
import { findAll, render } from '../../../utils/testing/renderer';

// A Solana transfer that reaches the network while the app lock covers it.
// Real: the transfer screen, the lock screen and native-stack. Signing and sending are replaced

const sends: ((pending: any) => void)[] = [];
const send = () => new Promise((resolve) => { sends.push(resolve); });
const hooks: any = {
    useTheme: () => ({}), useNetwork: () => ({ isTestnet: true }), useSolanaClients: () => ({}), useSolanaSelectedAccount: () => 'owner',
    useSolanaToken: () => null, useRegisterPendingSolana: () => () => { }, useSolanaTransactionFromOrder: () => null,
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
jest.doMock('../../../analytics/maestra', () => ({}));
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
    sends.length = 0;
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
    it.each(['locked', 'link after unlock', 'link without lock'])('finishes once with %s', async scenario => {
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
        await open('SolanaTransfer');

        const button = () => findAll(app.container, 'Pressable').find(x => x.props.hitSlop === 0 && x.props.onPress)!;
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
});

it('allows retry after cancellation and ignores overlapping and completed submissions', async () => {
    const submission = new SolanaSubmission();
    const send = jest.fn().mockRejectedValueOnce(new Error('cancelled')).mockResolvedValue('sent');
    await expect(submission.submit(send)).rejects.toThrow('cancelled');
    const pending = submission.submit(send);
    await expect(submission.submit(send)).resolves.toBeUndefined();
    await expect(pending).resolves.toBe('sent');
    await expect(submission.submit(send)).resolves.toBeUndefined();
    expect(send).toHaveBeenCalledTimes(2);
});
