import '../../utils/testing/reactNativeGlobals';
import { act } from 'react';
import { findAll, HostNode, render } from '../../utils/testing/renderer';
import { AuthWalletKeysContextProvider, AuthWalletKeysType, useKeysAuth } from './AuthWalletKeys';
import { WalletSecurePasscodeComponent } from './WalletSecurePasscodeComponent';

// Real: the auth provider, the import screen, the warning and the payment journal.
// Replaced: native views, key storage and permissions. No network module is available here

const mockValues = new Map<string, string>();
const mockStorage = {
    getAllKeys: () => [...mockValues.keys()], getString: (key: string) => mockValues.get(key),
    set: (key: string, value: string) => { mockValues.set(key, value); }, getNumber: () => undefined
};
const mockAlert = jest.fn();
const mockSheet = jest.fn();
const mockReset = jest.fn();
const mockReplaceAll = jest.fn();
const mockWallet = { addresses: [{}] as object[], biometrics: 'in-use', failKeys: async (): Promise<never> => { throw Error('corrupted'); } };

jest.mock('react-native', () => ({
    Alert: { alert: (...args: unknown[]) => mockAlert(...args) }, Platform: { OS: 'ios', select: (options: any) => options.ios },
    StyleSheet: { absoluteFill: {} }, View: 'View'
}));
jest.mock('react-native-reanimated', () => ({ __esModule: true, default: { View: 'AnimatedView' } }));
jest.mock('react-native-permissions', () => ({ openSettings: jest.fn() }));
jest.mock('react-native-safe-area-context', () => ({ useSafeAreaInsets: () => ({ top: 0, bottom: 0 }) }));
jest.mock('@expo/react-native-action-sheet', () => ({ useActionSheet: () => ({ showActionSheetWithOptions: mockSheet }) }));
// A getter, because this factory runs before mockStorage is assigned
jest.mock('../../storage/storage', () => ({ get storage() { return mockStorage; } }));
jest.mock('../../storage/walletKeys', () => ({
    SecureAuthenticationCancelledError: class extends Error { }, SecureBiometricKeyInvalidatedError: class extends Error { }
}));
jest.mock('../../storage/secureStorage', () => ({
    BiometricsState: { InUse: 'in-use', NotSet: 'not-set' }, PasscodeState: { Set: 'set', NotSet: 'not-set' },
    getBiometricsState: () => mockWallet.biometrics, getPasscodeState: () => 'set', getPasscodeLength: () => 6,
    loadKeyStorageRef: () => 'ref', encryptData: () => mockWallet.failKeys()
}));
jest.mock('../../storage/appState', () => ({
    getAppState: () => ({ addresses: mockWallet.addresses, selected: 0 }), getCurrentAddress: () => ({}), markAddressSecured: jest.fn()
}));
jest.mock('../../storage/appendWalletVersions', () => ({}));
jest.mock('../../storage/utilityKeys', () => ({}));
jest.mock('../../storage/getDeviceEncryption', () => ({}));
jest.mock('../../utils/log', () => ({ warn: jest.fn() }));
jest.mock('../../utils/checkBiometricsPermissions', () => ({ checkBiometricsPermissions: async () => 'corrupted' }));
jest.mock('../../utils/useTypedNavigation', () => ({ useTypedNavigation: () => ({ navigateAndReplaceAll: mockReplaceAll }) }));
jest.mock('../../utils/walletAuth', () => ({
    loadAccountKeys: () => mockWallet.failKeys(), WalletIdentityMismatchError: class extends Error { }
}));
jest.mock('../../utils/biometricsReenable', () => ({}));
jest.mock('../../engine/hooks', () => ({
    useBiometricsState: () => mockWallet.biometrics, useSetBiometricsState: () => jest.fn(), useTheme: () => ({}),
    useNetwork: () => ({ isTestnet: false }), useBounceableWalletFormat: () => [true, jest.fn()],
    useSetAppState: () => jest.fn(), useSetPasscodeState: () => jest.fn()
}));
jest.mock('../../engine/hooks/accounts/useLogoutAndReset', () => ({ useLogoutAndReset: () => mockReset }));
jest.mock('../../engine/types', () => ({ WalletVersions: { v5R1: 'v5R1' } }));
jest.mock('../../analytics/mixpanel', () => ({}));
jest.mock('../../analytics/appsflyer', () => ({}));
jest.mock('../../analytics/maestra', () => ({}));
jest.mock('../../systemFragment', () => ({ systemFragment: (component: unknown) => component }));
jest.mock('../../i18n/t', () => ({ t: (key: string) => key }));
jest.mock('../AppBlurContext', () => ({ useAppBlur: () => ({ setAuthInProgress: jest.fn() }) }));
jest.mock('../passcode/PasscodeInput', () => ({ PasscodeInput: 'PasscodeInput' }));
jest.mock('../passcode/PasscodeSetup', () => ({ PasscodeSetup: 'PasscodeSetup' }));
jest.mock('../navigation/CloseButton', () => ({ CloseButton: 'CloseButton' }));
jest.mock('../LoadingIndicator', () => ({ LoadingIndicator: 'LoadingIndicator' }));
jest.mock('../ScreenHeader', () => ({ ScreenHeader: 'ScreenHeader' }));
jest.mock('./WalletSecureComponent', () => ({ WalletSecureComponent: 'WalletSecureComponent' }));

type Button = { text: string, onPress: () => void };
let auth: AuthWalletKeysType;
const Capture = () => { auth = useKeysAuth(); return null; };
let unmount: (() => Promise<void>) | undefined;

async function open(child: JSX.Element): Promise<HostNode> {
    const view = await render(<AuthWalletKeysContextProvider><Capture />{child}</AuthWalletKeysContextProvider>);
    unmount = view.unmount;
    return view.container;
}

const pressReset = () => act(async () => { (mockAlert.mock.calls[0][2] as Button[])[1].onPress(); });

// Each opens its dialog, returns the message, then confirms with a single tap
const dialogs = {
    'corrupted keys while signing': async () => {
        await open(<></>);
        let failed!: Promise<unknown>;
        await act(async () => { failed = auth.authenticate().catch(error => error); });
        const message = mockAlert.mock.calls[0][1];
        await pressReset();
        expect(await failed).toBeInstanceOf(Error);
        return message;
    },
    'corrupted keys while adding a wallet': async () => {
        await open(<WalletSecurePasscodeComponent mnemonics={'test'} import={true} />);
        const message = mockAlert.mock.calls[0][1];
        await pressReset();
        return message;
    },
    'forgotten PIN while signing': async () => {
        mockWallet.biometrics = 'not-set';
        const container = await open(<></>);
        await act(async () => { auth.authenticate().catch(() => { }); });
        const pad = () => findAll(container, 'PasscodeInput')[0].props;
        jest.useFakeTimers();
        for (let i = 0; i < 5; i++) {
            await act(async () => {
                await expect(pad().onEntered('000000')).rejects.toThrow('Failed to load keys');
                jest.runAllTimers();
            });
        }
        jest.useRealTimers();
        await act(async () => { pad().onLogoutAndReset(); });
        const [{ message }, choose] = mockSheet.mock.calls[0];
        await act(async () => { choose(1); });
        return message;
    }
};

const pay = (state: string) => mockValues.set('solana.payments.v1.main.owner', JSON.stringify([
    { intent: 'i', signature: 's', time: 1, blockhash: 'b', lastValidBlockHeight: 0, state }
]));

beforeEach(() => {
    jest.clearAllMocks();
    mockValues.clear();
    Object.assign(mockWallet, { addresses: [{}], biometrics: 'in-use' });
});
afterEach(async () => {
    jest.restoreAllMocks();
    await unmount?.();
    unmount = undefined;
});

describe.each(Object.entries(dialogs))('%s', (name, reset) => {
    const base = name.startsWith('forgotten') ? 'confirm.logout.message' : 'security.auth.biometricsCorrupted.message';
    const warned = base + '\n\nsolana.wipeWarning';
    const expectReset = () => {
        expect(mockReplaceAll).toHaveBeenCalledWith('Welcome');
        expect(mockReset.mock.calls).toEqual([[true]]);
        expect(mockAlert.mock.calls.length + mockSheet.mock.calls.length).toBe(1);
    };

    it('warns about an unresolved payment and resets with the same tap', async () => {
        pay('checking');
        expect(await reset()).toBe(warned);
        expectReset();
    });

    it('keeps the message when every payment is resolved', async () => {
        pay('sent');
        expect(await reset()).toBe(base);
        expectReset();
    });

    it('still resets when the journal cannot be read', async () => {
        jest.spyOn(mockStorage, 'getAllKeys').mockImplementation(() => { throw Error('storage'); });
        expect(await reset()).toBe(warned);
        expectReset();
    });
});

it.each(['corrupted keys while signing', 'corrupted keys while adding a wallet'] as const)('warns with several wallets: %s', async name => {
    mockWallet.addresses = [{}, {}];
    pay('checking');
    expect(await dialogs[name]()).toBe('security.auth.biometricsCorrupted.messageLogout\n\nsolana.wipeWarning');
});
