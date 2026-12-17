import { Address } from '@ton/core';
import { mnemonicToWalletKey, sealBox, sign, signVerify } from '@ton/crypto';
import * as SecureStore from 'expo-secure-store';
import * as LocalAuthentication from 'expo-local-authentication';
import { Platform } from 'react-native';
import { WalletVersions, type SelectedAccount } from '../engine/types/appstate';
import { contractFromPublicKey } from '../engine/contractFromPublicKey';
import { resolveOnboarding } from '../fragments/resolveOnboarding';
import { canUpgradeAppState, doUpgrade, getAppState, getCurrentAddress, markAddressSecured, setAppState, type AppState } from './appState';
import { appendWalletVersions } from './appendWalletVersions';
import { runKeyStoreMigration } from '../fragments/secure/runKeyStoreMigration';
import { BiometricsState, getApplicationKey, migrateAndroidKeyStore } from './secureStorage';
import { loadWalletKeys } from './walletKeys';
import { deriveUtilityKey } from './utilityKeys';
import * as KeyStore from './modules/KeyStore';

function mockStorage() {
    const values = new Map<string, unknown>();
    return {
        values,
        storage: {
            getString: jest.fn((key: string) => values.get(key)),
            getBoolean: (key: string) => values.get(key),
            set: jest.fn((key: string, value: unknown) => values.set(key, value)),
            delete: (key: string) => values.delete(key)
        },
        sharedStoragePersistence: { getString: jest.fn(), set: jest.fn() }
    };
}
jest.mock('./storage', () => mockStorage());
jest.mock('react-native', () => ({ Platform: { OS: 'android' } }));
jest.mock('expo-secure-store', () => ({ getItemAsync: jest.fn(), setItemAsync: jest.fn() }));
jest.mock('expo-local-authentication', () => ({ supportedAuthenticationTypesAsync: jest.fn(), authenticateAsync: jest.fn() }));
jest.mock('./modules/KeyStore', () => ({
    getItemAsync: jest.fn(), getEnrolledLevelAsync: jest.fn(),
    SecurityLevel: { NONE: 0, SECRET: 1, BIOMETRIC: 2 }
}));
jest.mock('../engine/state/lockAppWithAuthState', () => ({ getLockAppWithAuthState: () => mockValues.get('lock') }));

const { values: mockValues, storage: { getString: mockRead, set: mockWrite } } =
    jest.requireMock<ReturnType<typeof mockStorage>>('./storage');

const appKey = Buffer.alloc(32, 7);
const encodedKey = appKey.toString('base64');

async function legacyAccount(index: number) {
    const plaintext = Buffer.from('synthetic account ' + index);
    const nonce = Buffer.alloc(24, index);
    const encrypted = Buffer.concat([nonce, sealBox(plaintext, nonce, appKey)]);
    const { publicKey } = await mnemonicToWalletKey(plaintext.toString().split(' '));
    return {
        address: contractFromPublicKey(publicKey, WalletVersions.v4R2, false).address.toString(),
        publicKey: publicKey.toString('base64'),
        secretKeyEnc: encrypted.toString('base64')
    };
}

beforeEach(() => {
    jest.resetAllMocks();
    mockValues.clear();
    mockRead.mockImplementation(key => mockValues.get(key));
    mockWrite.mockImplementation((key, value) => mockValues.set(key, value));
    (Platform as { OS: string }).OS = 'android';
    jest.mocked(SecureStore.getItemAsync).mockResolvedValue(encodedKey);
});

it.each(['app state', 'ledger state'])('loads legacy Ledger wallets when %s is imported first', first => {
    const wallets = [
        {
            acc: 0,
            address: Address.parseRaw('0:' + '11'.repeat(32)).toString(),
            deviceId: 'legacy-test-device',
            publicKey: Buffer.alloc(32, 0x11)
        },
        {
            acc: 2,
            address: Address.parseRaw('0:' + '22'.repeat(32)).toString(),
            publicKey: Buffer.alloc(32, 0x22)
        }
    ];
    jest.isolateModules(() => {
        const { values, storage } = jest.requireMock<ReturnType<typeof mockStorage>>('./storage');
        // Keep the previous storage key and Buffer JSON format as written on devices.
        values.set('ledgerWalletsKey', JSON.stringify(wallets));
        values.set('app_ledger_enabled', true);
        values.set('app_ledger_selected', wallets[1].address);
        const appStatePath = './appState';
        const ledgerPath = '../engine/state/ledger';
        jest.requireActual(first === 'app state' ? appStatePath : ledgerPath);
        const appState = jest.requireActual<typeof import('./appState')>(appStatePath);
        const ledger = jest.requireActual<typeof import('../engine/state/ledger')>(ledgerPath);
        // Check the read performed by atom initialization before any effect can rehydrate it.
        expect(storage.getString).toHaveBeenCalledWith('ledgerWalletsKey');
        expect(storage.getString).not.toHaveBeenCalledWith(undefined);

        const { snapshot_UNSTABLE } = jest.requireActual<typeof import('recoil')>('recoil');
        const snapshot = snapshot_UNSTABLE();
        expect(snapshot.getLoadable(ledger.ledgerWalletsAtom).valueOrThrow()).toEqual(wallets);
        expect(snapshot.getLoadable(ledger.ledgerEnabledState).valueOrThrow()).toBe(true);
        expect(appState.getLedgerSelected()).toBe(wallets[1].address);

        ledger.setLedgerWallets(wallets.slice(1));
        expect(values.get('ledgerWalletsKey')).toBe(JSON.stringify(wallets.slice(1)));
        expect(appState.getLedgerWallets()).toEqual(wallets.slice(1));
    });
});

it.each(['secretKeyEnc', 'publicKey', 'address'] as const)(
    'leaves all legacy accounts untouched if the second %s belongs to a different wallet',
    async field => {
        const [first, second] = await Promise.all([legacyAccount(1), legacyAccount(2)]);
        const original = JSON.stringify({ version: 1, selected: 0, addresses: [first, { ...second, [field]: first[field] }] });
        mockValues.set('app_state', original);
        await expect(doUpgrade(false)).rejects.toThrow();
        expect(mockWrite).not.toHaveBeenCalled();
        expect(mockValues.get('app_state')).toBe(original);
        expect(canUpgradeAppState()).toBe(true);
    }
);

it('keeps both accounts and selection across a failed v1 upgrade, retry and repeated startup', async () => {
    const addresses = await Promise.all([legacyAccount(1), legacyAccount(2)]);
    const original = JSON.stringify({ version: 1, selected: 1, addresses });
    mockValues.set('app_state', original);
    expect(resolveOnboarding(false, true)).toBe('WalletUpgrade');
    jest.mocked(SecureStore.getItemAsync).mockResolvedValueOnce(encodedKey).mockRejectedValueOnce(Error('cancelled'));
    await expect(doUpgrade(false)).rejects.toThrow();
    expect(mockValues.get('app_state')).toBe(original);
    expect(canUpgradeAppState()).toBe(true);
    await doUpgrade(false);
    expect(canUpgradeAppState()).toBe(false);
    const upgraded = mockValues.get('app_state');
    await doUpgrade(false);
    expect(mockValues.get('app_state')).toBe(upgraded);
    const state = getAppState();
    expect(state.selected).toBe(1);
    expect(state.addresses).toHaveLength(2);
    for (const [index, account] of state.addresses.entries()) {
        expect(account.address.equals(Address.parse(addresses[index].address))).toBe(true);
        expect(account.version).toBe(WalletVersions.v4R2);
        expect(account.secretKeyEnc.toString('base64')).toBe(addresses[index].secretKeyEnc);
        const keys = await loadWalletKeys(account.secretKeyEnc);
        expect(keys.keyPair.publicKey).toEqual(account.publicKey);
        const challenge = Buffer.from('offline migration check');
        const signature = sign(challenge, keys.keyPair.secretKey);
        expect(signVerify(challenge, signature, Buffer.from(addresses[index].publicKey, 'base64'))).toBe(true);
        expect(signVerify(challenge, signature, Buffer.from(addresses[1 - index].publicKey, 'base64'))).toBe(false);
        expect(account.utilityKey).toEqual(await deriveUtilityKey(keys.mnemonics));
    }
    const selected = getCurrentAddress();
    markAddressSecured(selected.address);
    mockValues.set('passcode-state', 'set');
    expect(resolveOnboarding(false, true)).toBe('Home');
    mockValues.set('lock', true);
    expect(resolveOnboarding(false, true)).toBe('AppStartAuth');
    mockValues.set('app_ledger_selected', selected.addressString);
    expect(resolveOnboarding(false, false)).toBe('LedgerApp');
});

it('preserves v1 data on a failed save and does not restore accounts removed during authentication', async () => {
    const addresses = [await legacyAccount(1)];
    const original = JSON.stringify({ version: 1, selected: 0, addresses });
    mockValues.set('app_state', original);
    mockWrite.mockImplementationOnce(() => mockValues);
    await expect(doUpgrade(false)).rejects.toThrow('Unable to save upgraded wallet state');
    expect(mockValues.get('app_state')).toBe(original);

    jest.mocked(SecureStore.getItemAsync).mockImplementationOnce(async () => {
        mockValues.delete('app_state');
        return encodedKey;
    });
    await doUpgrade(false);
    expect(getAppState()).toEqual({ addresses: [], selected: -1 });
});

it('retains existing v2 V4 and W5 wallets, including the selected testnet address', async () => {
    const addresses = await Promise.all([legacyAccount(1), legacyAccount(2)]);
    const accounts = await Promise.all(addresses.map(async (account, index) => {
        const secretKeyEnc = Buffer.from(account.secretKeyEnc, 'base64');
        const { keyPair, mnemonics } = await loadWalletKeys(secretKeyEnc);
        const version = index ? WalletVersions.v5R1 : WalletVersions.v4R2;
        const { address } = contractFromPublicKey(keyPair.publicKey, version, true);
        return {
            address, addressString: address.toString({ testOnly: true }), publicKey: keyPair.publicKey,
            secretKeyEnc, utilityKey: await deriveUtilityKey(mnemonics), version
        };
    }));
    setAppState({ addresses: accounts, selected: 1 }, true);
    const serialized = mockValues.get('app_state');
    expect(canUpgradeAppState()).toBe(false);
    await doUpgrade(true);
    expect(mockValues.get('app_state')).toBe(serialized);
    expect(getAppState().addresses.map(account => account.version)).toEqual([WalletVersions.v4R2, WalletVersions.v5R1]);
    const selected = getCurrentAddress();
    expect(selected.addressString).toBe(accounts[1].addressString);
    expect(Address.parseFriendly(selected.addressString).isTestOnly).toBe(true);
    expect((await loadWalletKeys(selected.secretKeyEnc)).keyPair.publicKey).toEqual(accounts[1].publicKey);
});

describe('appending wallet versions', () => {
    type WalletMaterial = Pick<SelectedAccount, 'publicKey' | 'utilityKey' | 'secretKeyEnc'>;

    function walletFixture(): WalletMaterial {
        return {
            publicKey: Buffer.from('671e0395fd80ad296be2bca5cf5c85c23d3e4f832c3efb1b23cad3da9ca3fee4', 'hex'),
            utilityKey: Buffer.alloc(64, 7),
            secretKeyEnc: Buffer.from([0x00, 0x7f, 0x80, 0xff])
        };
    }

    function existingWallet(wallet: WalletMaterial, version: WalletVersions, isTestnet: boolean): SelectedAccount {
        const { address } = contractFromPublicKey(wallet.publicKey, version, isTestnet);
        return { ...wallet, version, address, addressString: address.toString({ testOnly: isTestnet, bounceable: false }) };
    }

    it.each([
        {
            network: 'mainnet',
            isTestnet: false,
            versions: [WalletVersions.v5R1, WalletVersions.v4R2],
            expected: ['EQCWOnDcjAzqnIC6RWKtxwB3-2_sno2Su1oAWlhihDQQ5KrP', 'EQD_XdWevORtYcZBMshj2ZThQXiUhfVXf5xDAfMZAh0MO943']
        },
        {
            network: 'testnet',
            isTestnet: true,
            versions: [WalletVersions.v4R2, WalletVersions.v5R1],
            expected: ['kQD_XdWevORtYcZBMshj2ZThQXiUhfVXf5xDAfMZAh0MO2W9', 'kQDu-P8jvItEdJjrINrp4W3WcRpCdj8GyhjF2ivzUQMaNpV5']
        }
    ])('appends V4 and W5 in the requested order and round-trips the $network state', ({ isTestnet, versions, expected }) => {
        const wallet = walletFixture();
        const material = walletFixture();
        const other = existingWallet({ ...walletFixture(), publicKey: Buffer.alloc(32, 0x42) }, WalletVersions.v4R2, isTestnet);
        const original: AppState = { addresses: [other], selected: 0 };
        Object.freeze(original);
        Object.freeze(original.addresses);
        Object.freeze(other);
        Object.freeze(wallet);
        Object.freeze(versions);

        const next = appendWalletVersions(original, wallet, versions, isTestnet);
        expect(original).toEqual({ addresses: [other], selected: 0 });
        expect(next.addresses[0]).toEqual(other);
        expect(next.selected).toBe(2);
        expect(next.addresses.slice(1).map(account => account.version)).toEqual(versions);
        expect(next.addresses.slice(1).map(account => account.address.toRawString()))
            .toEqual(expected.map(address => Address.parseFriendly(address).address.toRawString()));
        expect(mockWrite).not.toHaveBeenCalled();

        setAppState(next, isTestnet);
        const restored = getAppState();
        expect(restored.selected).toBe(next.selected);
        expect(restored.addresses.map(account => account.version)).toEqual([other.version, ...versions]);
        expect(restored.addresses.slice(1).map(account => account.addressString)).toEqual(expected);
        expect(getCurrentAddress().addressString).toBe(expected[1]);
        for (const account of restored.addresses.slice(1)) {
            expect(account).toMatchObject(material);
        }
        expect(wallet).toEqual(material);
    });

    it('preserves the existing record and selects it when its version is requested last', () => {
        const wallet = walletFixture();
        const existing = existingWallet({
            ...walletFixture(),
            secretKeyEnc: Buffer.from([0xff, 0x80, 0x7f, 0x00]),
            utilityKey: Buffer.alloc(64, 8)
        }, WalletVersions.v4R2, true);
        const other = existingWallet({ ...walletFixture(), publicKey: Buffer.alloc(32, 0x42) }, WalletVersions.v5R1, true);
        const original: AppState = { addresses: [existing, other], selected: 1 };
        const versions = [WalletVersions.v5R1, WalletVersions.v5R1, WalletVersions.v4R2];
        Object.freeze(existing);

        const next = appendWalletVersions(original, wallet, versions, true);
        expect(next.selected).toBe(0);
        expect(next.addresses).toHaveLength(3);
        expect(next.addresses.slice(0, 2)).toEqual([existing, other]);
        expect(next.addresses[0].secretKeyEnc).toEqual(Buffer.from([0xff, 0x80, 0x7f, 0x00]));
        expect(next.addresses[0].utilityKey).toEqual(Buffer.alloc(64, 8));
        expect(next.addresses[2]).toMatchObject({ ...wallet, version: WalletVersions.v5R1 });
        expect(original).toEqual({ addresses: [existing, other], selected: 1 });
        expect(appendWalletVersions(next, wallet, versions, true)).toEqual(next);
    });

    it('sets the first selection when a single version is requested for an empty state', () => {
        const original: AppState = { addresses: [], selected: -1 };
        const wallet = walletFixture();

        const next = appendWalletVersions(original, wallet, [WalletVersions.v5R1], false);
        expect(next.selected).toBe(0);
        expect(next.addresses).toHaveLength(1);
        expect(next.addresses[0]).toMatchObject({ ...wallet, version: WalletVersions.v5R1 });
        expect(original).toEqual({ addresses: [], selected: -1 });
    });

    it.each([
        { label: 'empty', versions: [] },
        { label: 'unsupported', versions: ['unsupported' as WalletVersions] },
        { label: 'partly supported', versions: [WalletVersions.v4R2, 'unsupported' as WalletVersions] }
    ])('rejects $label version selections without changing state', ({ versions }) => {
        const wallet = walletFixture();
        const original: AppState = { addresses: [], selected: -1 };

        expect(() => appendWalletVersions(original, wallet, versions, false)).toThrow();
        expect(original).toEqual({ addresses: [], selected: -1 });
        expect(wallet).toEqual(walletFixture());
        expect(mockWrite).not.toHaveBeenCalled();
    });
});

it.each(['missing', 'wrong', 'cancelled', 'wallet switch'])(
    'keeps the previous signing path when Android read-back fails: %s',
    async mode => {
        const account = await legacyAccount(1);
        mockValues.set('ton-storage-kind', 'key-store');
        mockValues.set('ton-storage-ref', 'test-ref');
        jest.mocked(KeyStore.getItemAsync).mockResolvedValue(encodedKey);
        jest.mocked(SecureStore.getItemAsync).mockImplementationOnce(async () => {
            if (mode === 'cancelled') { throw Error('Authentication cancelled'); }
            if (mode === 'wallet switch') {
                mockValues.set('ton-storage-ref', 'replacement');
                return encodedKey;
            }
            return mode === 'missing' ? null : Buffer.alloc(32, 99).toString('base64');
        });
        await expect(migrateAndroidKeyStore()).rejects.toThrow();
        expect(mockWrite).not.toHaveBeenCalled();
        expect(mockValues.get('ton-storage-kind')).toBe('key-store');
        expect(mockValues.has('key-store-migrated')).toBe(false);
        if (mode === 'wallet switch') {
            expect(mockValues.get('ton-storage-ref')).toBe('replacement');
            return;
        }
        const challenge = Buffer.from('offline Android migration check');
        for (const storageType of ['key-store', 'secure-store']) {
            if (storageType === 'secure-store') { await migrateAndroidKeyStore(); }
            expect(mockValues.get('ton-storage-kind')).toBe(storageType);
            const { keyPair } = await loadWalletKeys(Buffer.from(account.secretKeyEnc, 'base64'));
            expect(signVerify(challenge, sign(challenge, keyPair.secretKey), Buffer.from(account.publicKey, 'base64'))).toBe(true);
        }
    }
);

it('retries Android KeyStore migration after a failed native write', async () => {
    mockValues.set('ton-storage-kind', 'key-store');
    mockValues.set('ton-storage-ref', 'test-ref');
    jest.mocked(KeyStore.getItemAsync).mockResolvedValue(encodedKey);
    jest.mocked(SecureStore.setItemAsync).mockRejectedValueOnce(Error('storage full'));
    await expect(migrateAndroidKeyStore()).rejects.toThrow('storage full');
    expect(mockValues.get('ton-storage-kind')).toBe('key-store');
    expect(mockValues.has('key-store-migrated')).toBe(false);
    await expect(getApplicationKey()).resolves.toEqual(appKey);
    await migrateAndroidKeyStore();
    expect(SecureStore.setItemAsync).toHaveBeenLastCalledWith('test-ref', encodedKey, { requireAuthentication: true });
    expect(mockValues.get('key-store-migrated')).toBe(true);
    await expect(getApplicationKey()).resolves.toEqual(appKey);
    expect(SecureStore.getItemAsync).toHaveBeenCalledWith('test-ref');
});

it('keeps new wallet metadata intact if the active wallet changes during the key migration', async () => {
    mockValues.set('ton-storage-kind', 'key-store');
    mockValues.set('ton-storage-ref', 'test-ref');
    jest.mocked(KeyStore.getItemAsync).mockResolvedValue(encodedKey);
    jest.mocked(SecureStore.setItemAsync).mockImplementationOnce(async () => {
        mockValues.set('ton-storage-ref', 'replacement');
        mockValues.set('ton-storage-kind', 'local-authentication');
    });
    await expect(migrateAndroidKeyStore()).rejects.toThrow('Wallet changed during key migration');
    expect(mockValues.get('ton-storage-kind')).toBe('local-authentication');
    expect(mockValues.has('key-store-migrated')).toBe(false);
});

it('leaves iOS Keychain alone during Android migration', async () => {
    (Platform as { OS: string }).OS = 'ios';
    await migrateAndroidKeyStore();
    expect(SecureStore.setItemAsync).not.toHaveBeenCalled();
    await expect(getApplicationKey()).resolves.toEqual(appKey);
    expect(SecureStore.getItemAsync).toHaveBeenCalledWith('ton-application-key-v5');
});

it('requires successful authentication for legacy local keys after cancellation', async () => {
    mockValues.set('ton-bypass-encryption', true);
    mockValues.set('ton-application-key-v5', encodedKey);
    jest.mocked(LocalAuthentication.supportedAuthenticationTypesAsync).mockResolvedValue([1]);
    jest.mocked(LocalAuthentication.authenticateAsync)
        .mockResolvedValueOnce({ success: false, error: 'user_cancel' })
        .mockResolvedValueOnce({ success: true });
    await expect(getApplicationKey()).rejects.toThrow('Authentication canceled');
    await expect(getApplicationKey()).resolves.toEqual(appKey);
});

describe('legacy Android migration routing', () => {
    beforeEach(async () => {
        mockValues.set('app_state', JSON.stringify({ version: 1, selected: 0, addresses: [await legacyAccount(1)] }));
        await doUpgrade(false);
        markAddressSecured(getCurrentAddress().address);
        mockValues.set('ton-storage-kind', 'key-store');
        mockValues.set('ton-storage-ref', 'legacy');
        mockValues.set('passcode-state', 'set');
        jest.mocked(KeyStore.getEnrolledLevelAsync).mockResolvedValue(KeyStore.SecurityLevel.SECRET);
        expect(resolveOnboarding(false, true)).toBe('KeyStoreMigration');
    });

    const unlock = async () => ({
        keys: { keyPair: await mnemonicToWalletKey(['synthetic', 'account', '1']), mnemonics: [] },
        passcode: '123456'
    });

    it.each([KeyStore.SecurityLevel.NONE, KeyStore.SecurityLevel.SECRET])(
        'leaves migration only after verifying PIN access at security level %s', async level => {
            jest.mocked(KeyStore.getEnrolledLevelAsync).mockResolvedValue(level);
            const authenticate = jest.fn(unlock);
            const setBiometrics = jest.fn();
            expect(await runKeyStoreMigration(authenticate, setBiometrics)).toBe('done');
            expect(resolveOnboarding(false, true)).toBe('Home');
            expect(authenticate).toHaveBeenCalledTimes(1);
            expect(setBiometrics).toHaveBeenCalledWith(BiometricsState.NotSet);
            expect(mockValues.get('ton-storage-kind')).toBe('key-store');
            expect(SecureStore.setItemAsync).not.toHaveBeenCalled();
        }
    );

    it('migrates directly through the native store with strong biometrics and no PIN', async () => {
        mockValues.delete('passcode-state');
        jest.mocked(KeyStore.getEnrolledLevelAsync).mockResolvedValue(KeyStore.SecurityLevel.BIOMETRIC);
        jest.mocked(KeyStore.getItemAsync).mockResolvedValue(encodedKey);
        const authenticate = jest.fn(unlock);
        expect(await runKeyStoreMigration(authenticate, jest.fn())).toBe('done');
        expect(authenticate).not.toHaveBeenCalled();
        expect(mockValues.get('ton-storage-kind')).toBe('secure-store');
        expect(SecureStore.getItemAsync).toHaveBeenCalledWith('legacy');
    });

    it('requires PIN setup if there is no PIN', async () => {
        mockValues.delete('passcode-state');
        const authenticate = jest.fn(unlock);
        expect(await runKeyStoreMigration(authenticate, jest.fn())).toBe('setup');
        expect(authenticate).not.toHaveBeenCalled();
        expect(mockValues.has('key-store-migrated')).toBe(false);
    });

    it.each(['cancel', 'wallet switch', 'wrong key', 'dropped marker'])(
        'keeps migration retryable on %s', async failure => {
            const authenticate = async () => {
                if (failure === 'cancel') { throw Error('cancel'); }
                if (failure === 'wallet switch') { mockValues.set('ton-storage-ref', 'replaced'); }
                if (failure === 'dropped marker') { mockWrite.mockImplementationOnce(() => mockValues); }
                const res = await unlock();
                if (failure === 'wrong key') { res.keys.keyPair = await mnemonicToWalletKey(['other']); }
                return res;
            };
            await expect(runKeyStoreMigration(authenticate, jest.fn())).rejects.toThrow();
            expect(mockValues.has('key-store-migrated')).toBe(false);
            expect(resolveOnboarding(false, true)).toBe('KeyStoreMigration');
        }
    );
});
