import { sign } from '@ton/crypto';
import { deleteItemAsync, getItemAsync, setItemAsync } from 'expo-secure-store';
import { Platform } from 'react-native';
import { storage } from './storage';
import {
    decryptData,
    encryptAndStoreAppKeyWithBiometrics,
    encryptAndStoreAppKeyWithPasscode,
    generateKeyFromPasscode,
    generateNewKeyAndEncryptWithPasscode,
    getApplicationKey,
    getPasscodeLength,
    PasscodeState,
    updatePasscode
} from './secureStorage';
import { authenticationInterruption, loadWalletKeys, SecureBiometricKeyInvalidatedError, SecureFailedLoadKeysError } from './walletKeys';

jest.mock('react-native', () => ({ Platform: { OS: 'android' } }));
jest.mock('expo-secure-store', () => ({
    getItemAsync: jest.fn(),
    setItemAsync: jest.fn(),
    deleteItemAsync: jest.fn(),
    WHEN_PASSCODE_SET_THIS_DEVICE_ONLY: 'whenPasscodeSetThisDeviceOnly'
}));
jest.mock('expo-local-authentication', () => ({}));
jest.mock('./modules/KeyStore', () => ({}));
jest.mock('./storage', () => ({
    storage: { getString: jest.fn(), getNumber: jest.fn(), set: jest.fn(), delete: jest.fn() }
}));

// Frozen 2.5.46 format. The plaintext is synthetic text, never a user's recovery phrase.
const encryptedWallet = Buffer.from(
    'AgICAgICAgICAgICAgICAgICAgICAgICc3MivUe6kLYO/UGunGJoClPrNrh8niZa8DapsBYCwaN44maAAxTz1klOvvmgNcUnsG6h',
    'base64'
);
const legacySalt = '11'.repeat(32);

let values: Record<string, string | number>;
beforeEach(() => {
    values = {
        'passcode-length': 4,
        'ton-storage-kind': 'secure-store',
        'ton-storage-ref': 'fixture',
        'ton-storage-passcode-nacl': legacySalt,
        'ton-storage-passcode-enc-key-fixture':
            'AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBobHV2/ldqn2kxmxeYaYfiNrIuJgrf2utCITGpH/d6eW1iTVffzT1KFIvPRHdiHna'
    };
    (storage.getString as jest.Mock).mockImplementation(key => values[key]);
    (storage.getNumber as jest.Mock).mockImplementation(key => values[key]);
    (storage.delete as jest.Mock).mockReset().mockImplementation(key => { delete values[key]; });
    jest.mocked(deleteItemAsync).mockReset();
    jest.mocked(getItemAsync).mockReset();
    jest.mocked(setItemAsync).mockReset();
    (storage.set as jest.Mock).mockReset().mockImplementation((key, value) => {
        values[key] = value;
    });
});

// Known PBKDF2-HMAC-SHA512 answers using the app's original UTF-8 salt and 100000 iterations.
it.each([
    ['1357', '01bdfd0b740644434587108c13bf40cc957811e6519c10e9830f5a4b91891a15'],
    ['246810', '3580e12a715fe934015a9169bc8f6f81c081506e02bb9ed51c143c1a385c6c72']
])('preserves PIN key derivation for %s', async (pin, expected) => {
    const { key, salt } = await generateKeyFromPasscode(pin, legacySalt);
    expect(salt).toBe(legacySalt);
    expect(key.toString('hex')).toBe(expected);
});

it.each(['ton-storage-previous-pin-record', 'ton-storage-passcode-nacl', 'ton-storage-passcode-enc-key-fixture', 'passcode-length'])(
    'can still unlock and retry after interrupted PIN change at %s', async failAt => {
        (storage.set as jest.Mock).mockImplementation((key, value) => {
            if (key === failAt) {
                throw Error('Storage full');
            }
            values[key] = value;
        });
        const onChange = jest.fn();
        await expect(updatePasscode('1357', '246810', onChange)).rejects.toThrow();
        expect(onChange).not.toHaveBeenCalled();
        expect(getPasscodeLength()).toBe(4);
        await checkSigningIdentity('1357');
        (storage.set as jest.Mock).mockImplementation((key, value) => { values[key] = value; });
        await updatePasscode('1357', '246810', onChange);
        expect(getPasscodeLength()).toBe(6);
        expect(values['ton-storage-previous-pin-record']).toBeUndefined();
        await checkSigningIdentity('246810');
    }
);

it('keeps the previous PIN authoritative when the final storage commit fails', async () => {
    (storage.delete as jest.Mock).mockImplementationOnce(() => undefined);
    await expect(updatePasscode('1357', '246810', jest.fn())).rejects.toThrow();
    expect(getPasscodeLength()).toBe(4);
    await checkSigningIdentity('1357');
    await expect(loadWalletKeys(encryptedWallet, '246810')).rejects.toBeInstanceOf(SecureFailedLoadKeysError);
});

it.each(['cleared storage', 'surviving journal'])(
    'uses the new PIN and application key after reinitialization with %s', async startingState => {
        jest.mocked(storage.delete).mockImplementationOnce(() => undefined);
        await expect(updatePasscode('1357', '246810', jest.fn())).rejects.toThrow();
        await checkSigningIdentity('1357');
        const previousJournal = values['ton-storage-previous-pin-record'];
        expect(previousJournal).toBeDefined();
        values = startingState === 'cleared storage' ? {} : { 'ton-storage-previous-pin-record': previousJournal };
        await expect(loadWalletKeys(encryptedWallet, '1357')).rejects.toBeInstanceOf(SecureFailedLoadKeysError);

        const data = Buffer.from('new synthetic wallet fixture');
        const ciphertext = await generateNewKeyAndEncryptWithPasscode(data, '369036', jest.fn());
        expect(values['ton-storage-ref']).toMatch(/^[a-f0-9]{64}$/);
        expect(getPasscodeLength()).toBe(6);
        await expect(decryptData(ciphertext, '369036')).resolves.toEqual(data);
        await expect(decryptData(ciphertext, '1357')).rejects.toThrow();
        await expect(loadWalletKeys(encryptedWallet, '369036')).rejects.toBeInstanceOf(SecureFailedLoadKeysError);
    }
);

it('keeps the previous PIN if a storage write silently fails', async () => {
    jest.mocked(storage.set).mockImplementation((key, value) => {
        if (key !== 'ton-storage-passcode-enc-key-fixture') {
            values[key] = value as string | number;
        }
    });
    await expect(updatePasscode('1357', '246810', jest.fn())).rejects.toThrow();
    expect(getPasscodeLength()).toBe(4);
    await checkSigningIdentity('1357');
});

it.each(['{invalid', 'null', '{"ref":"fixture","length":"6"}', '{"ref":"different"}'])(
    'can read an intact PIN record with unusable backup %s', async backup => {
        values['ton-storage-previous-pin-record'] = backup;
        expect(getPasscodeLength()).toBe(4);
        await checkSigningIdentity('1357');
    }
);

it('commits only one of two concurrent changes with the same previous PIN', async () => {
    const pins = ['246810', '3690'];
    const results = await Promise.allSettled(pins.map(pin => updatePasscode('1357', pin, jest.fn())));
    expect(results.filter(result => result.status === 'fulfilled')).toHaveLength(1);
    await checkSigningIdentity(pins[results.findIndex(result => result.status === 'fulfilled')]);
});

async function checkSigningIdentity(pin?: string) {
    const { keyPair } = await loadWalletKeys(encryptedWallet, pin);
    expect(keyPair.publicKey.toString('hex')).toBe('a5a9df661b7f558085f164bd7bb826d8e0bbcb8f46bb655430ebaeea7e23f13f');
    const signature = sign(Buffer.from('upgrade-check'), keyPair.secretKey);
    expect(signature.toString('hex')).toBe(
        'd97bfa563f36ff5d80acd9db9ceacb32f3cd9c30b8b31c9b0b94e0105e2a219c' +
        'aea0df342f48211772f2d789ffe266ad310604d23b217dcf085f63f9f9b5b104'
    );
}

it('opens an existing wallet and preserves its signing identity after a PIN change', async () => {
    await checkSigningIdentity('1357');
    const onChange = jest.fn();
    await updatePasscode('1357', '246810', onChange);
    expect(onChange).toHaveBeenCalledWith(PasscodeState.Set);
    expect(storage.set).toHaveBeenCalledWith('passcode-length', 6);
    await expect(loadWalletKeys(encryptedWallet, '1357')).rejects.toBeInstanceOf(SecureFailedLoadKeysError);
    await checkSigningIdentity('246810');
    await updatePasscode('246810', '3690', onChange);
    expect(getPasscodeLength()).toBe(4);
    await expect(loadWalletKeys(encryptedWallet, '246810')).rejects.toBeInstanceOf(SecureFailedLoadKeysError);
    await checkSigningIdentity('3690');
});

it('preserves the original encrypted key when the old PIN is wrong', async () => {
    await expect(updatePasscode('0000', '246810', jest.fn())).rejects.toThrow();
    expect(storage.set).not.toHaveBeenCalled();
    await checkSigningIdentity('1357');
});

it('rejects corrupted wallet data', async () => {
    const corrupted = Buffer.from(encryptedWallet);
    corrupted[corrupted.length - 1] ^= 1;
    await expect(loadWalletKeys(corrupted, '1357')).rejects.toBeInstanceOf(SecureFailedLoadKeysError);
});

it.each([
    ['User canceled the operation.', 'cancelled'],
    ['Could not Authenticate the user: User canceled the authentication. Cancel', 'cancelled'],
    ['Could not Authenticate the user: Lockout permanent. Try again later', 'locked'],
    ['Could not authenticate the user', 'locked']
])('preserves PIN signing when the native prompt reports %s', async (message, reason) => {
    jest.mocked(getItemAsync).mockRejectedValueOnce(Error(message));
    await expect(loadWalletKeys(encryptedWallet).catch(authenticationInterruption)).resolves.toBe(reason);
    expect(storage.set).not.toHaveBeenCalled();
    await checkSigningIdentity('1357');
});

it.each(['android', 'ios'])('can unlock with the PIN after losing biometric access on %s', async os => {
    (Platform as { OS: string }).OS = os;
    jest.mocked(getItemAsync).mockResolvedValue(null);
    await expect(loadWalletKeys(encryptedWallet)).rejects.toBeInstanceOf(SecureBiometricKeyInvalidatedError);
    await checkSigningIdentity('1357');
    jest.mocked(setItemAsync).mockRejectedValueOnce(Error('Native write failed'));
    await expect(encryptAndStoreAppKeyWithBiometrics('1357')).rejects.toThrow('Native write failed');
    await checkSigningIdentity('1357');
    jest.mocked(setItemAsync).mockImplementation(async (_ref, key) => {
        jest.mocked(getItemAsync).mockResolvedValue(key);
    });
    await encryptAndStoreAppKeyWithBiometrics('1357');
    await checkSigningIdentity();
});

function selectReplacementWallet() {
    values['ton-storage-ref'] = 'replacement';
    values['ton-storage-kind'] = 'local-authentication';
}

it('rejects a biometric setup started before a wallet switch without native writes', async () => {
    const setup = encryptAndStoreAppKeyWithBiometrics('1357');
    selectReplacementWallet();

    await expect(setup).rejects.toThrow();
    expect(deleteItemAsync).not.toHaveBeenCalled();
    expect(setItemAsync).not.toHaveBeenCalled();
    expect(storage.set).not.toHaveBeenCalled();
    expect(values['ton-storage-kind']).toBe('local-authentication');
});

it('preserves the key-store marker and PIN if biometric storage rejects the native write', async () => {
    values['ton-storage-kind'] = 'key-store';
    jest.mocked(setItemAsync).mockRejectedValueOnce(Error('Native write failed'));

    await expect(encryptAndStoreAppKeyWithBiometrics('1357')).rejects.toThrow('Native write failed');
    expect(values['ton-storage-kind']).toBe('key-store');
    expect(values['ton-storage-ref']).toBe('fixture');
    await checkSigningIdentity('1357');
});

it.each(['delete', 'write'])('does not continue biometric setup when the wallet changes during native %s', async step => {
    values['ton-storage-kind'] = 'key-store';
    if (step === 'delete') {
        jest.mocked(deleteItemAsync).mockImplementationOnce(async () => selectReplacementWallet());
    } else {
        jest.mocked(setItemAsync).mockImplementationOnce(async () => selectReplacementWallet());
    }

    await expect(encryptAndStoreAppKeyWithBiometrics('1357')).rejects.toThrow();
    expect(jest.mocked(deleteItemAsync).mock.calls.map(([ref]) => ref)).toEqual(['fixture']);
    expect(jest.mocked(setItemAsync).mock.calls.map(([ref]) => ref)).toEqual(step === 'delete' ? [] : ['fixture']);
    expect(storage.set).not.toHaveBeenCalled();
    expect(values['ton-storage-ref']).toBe('replacement');
    expect(values['ton-storage-kind']).toBe('local-authentication');
});

async function prepareInitialPinSetup() {
    const appKey = await getApplicationKey('1357');
    values = { 'ton-storage-kind': 'secure-store', 'ton-storage-ref': 'fixture' };
    return appKey.toString('base64');
}

it('does not set an initial PIN on a wallet that replaces the one read from native storage', async () => {
    const appKey = await prepareInitialPinSetup();
    jest.mocked(getItemAsync).mockImplementationOnce(async () => {
        selectReplacementWallet();
        return appKey;
    });
    const onSet = jest.fn();

    await expect(encryptAndStoreAppKeyWithPasscode('246810', onSet)).rejects.toThrow();
    expect(jest.mocked(getItemAsync).mock.calls.map(([ref]) => ref)).toEqual(['fixture']);
    expect(storage.set).not.toHaveBeenCalled();
    expect(onSet).not.toHaveBeenCalled();
    expect(values['ton-storage-ref']).toBe('replacement');
    expect(values['ton-storage-kind']).toBe('local-authentication');
});

it.each(['ton-storage-passcode-nacl', 'ton-storage-passcode-enc-key-fixture', 'passcode-length', 'passcode-state'])(
    'does not report initial PIN setup when storing %s silently fails', async failedKey => {
        jest.mocked(getItemAsync).mockResolvedValue(await prepareInitialPinSetup());
        jest.mocked(storage.set).mockImplementation((key, value) => {
            if (key !== failedKey) {
                values[key] = value as string | number;
            }
        });
        const onSet = jest.fn();

        await expect(encryptAndStoreAppKeyWithPasscode('246810', onSet)).rejects.toThrow();
        expect(onSet).not.toHaveBeenCalled();
    }
);

it('can unlock the existing wallet after setting an initial PIN', async () => {
    jest.mocked(getItemAsync).mockResolvedValue(await prepareInitialPinSetup());
    const onSet = jest.fn();

    await encryptAndStoreAppKeyWithPasscode('246810', onSet);
    expect(onSet).toHaveBeenCalledTimes(1);
    expect(onSet).toHaveBeenCalledWith(PasscodeState.Set);
    expect(getPasscodeLength()).toBe(6);
    expect(values['passcode-state']).toBe(PasscodeState.Set);
    await checkSigningIdentity('246810');
});

it('does not write a new wallet key after the active wallet changes during setup', async () => {
    values = {};
    const onSet = jest.fn();
    const setup = generateNewKeyAndEncryptWithPasscode(Buffer.from('new synthetic wallet fixture'), '369036', onSet);
    selectReplacementWallet();

    await expect(setup).rejects.toThrow();
    expect(storage.set).not.toHaveBeenCalled();
    expect(onSet).not.toHaveBeenCalled();
    expect(values['ton-storage-ref']).toBe('replacement');
    expect(values['ton-storage-kind']).toBe('local-authentication');
});

it('does not return new wallet data if the PIN state marker was dropped', async () => {
    values = {};
    jest.mocked(storage.set).mockImplementation((key, value) => {
        if (key !== 'passcode-state') {
            values[key] = value as string | number;
        }
    });
    const onSet = jest.fn();
    await expect(generateNewKeyAndEncryptWithPasscode(
        Buffer.from('new synthetic wallet fixture'), '369036', onSet
    )).rejects.toThrow();
    expect(onSet).not.toHaveBeenCalled();
});

it.each(['reference', 'encrypted key'])(
    'does not report new-wallet PIN setup if the %s write silently fails', async failedWrite => {
        values = {};
        jest.mocked(storage.set).mockImplementation((key, value) => {
            const shouldDrop = failedWrite === 'reference'
                ? key === 'ton-storage-ref'
                : key.startsWith('ton-storage-passcode-enc-key-');
            if (!shouldDrop) {
                values[key] = value as string | number;
            }
        });
        const onSet = jest.fn();

        await expect(generateNewKeyAndEncryptWithPasscode(
            Buffer.from('new synthetic wallet fixture'), '369036', onSet
        )).rejects.toThrow();
        expect(onSet).not.toHaveBeenCalled();
        expect(values['ton-storage-ref']).toBeUndefined();
    }
);

it('preserves PIN access and rejects biometric setup when the storage kind write silently fails', async () => {
    values['ton-storage-kind'] = 'key-store';
    jest.mocked(storage.set).mockImplementation((key, value) => {
        if (key !== 'ton-storage-kind') {
            values[key] = value as string | number;
        }
    });

    await expect(encryptAndStoreAppKeyWithBiometrics('1357')).rejects.toThrow();
    expect(jest.mocked(setItemAsync).mock.calls.map(([ref]) => ref)).toEqual(['fixture']);
    expect(values['ton-storage-kind']).toBe('key-store');
    await checkSigningIdentity('1357');
});

it('refuses initial PIN setup over an interrupted change until the old PIN authorizes a retry', async () => {
    const key = await getApplicationKey('1357');
    jest.mocked(getItemAsync).mockResolvedValue(key.toString('base64'));
    jest.mocked(storage.delete).mockImplementationOnce(() => undefined);
    await expect(updatePasscode('1357', '246810', jest.fn())).rejects.toThrow();
    const before = { ...values };
    const onSet = jest.fn();

    await expect(encryptAndStoreAppKeyWithPasscode('369036', onSet)).rejects.toThrow();
    expect(onSet).not.toHaveBeenCalled();
    expect(values).toEqual(before);
    await checkSigningIdentity('1357');
    await updatePasscode('1357', '369036', onSet);
    await checkSigningIdentity('369036');
    expect(getPasscodeLength()).toBe(6);
});

it('does not replace a PIN configured during the native initial setup prompt', async () => {
    const key = await prepareInitialPinSetup();
    jest.mocked(getItemAsync).mockImplementationOnce(async () => {
        values['passcode-state'] = PasscodeState.Set;
        return key;
    });
    const onSet = jest.fn();
    await expect(encryptAndStoreAppKeyWithPasscode('246810', onSet)).rejects.toThrow();
    expect(storage.set).not.toHaveBeenCalled();
    expect(onSet).not.toHaveBeenCalled();
});

it.each(['before', 'during'])('preserves a previous PIN record appearing %s native setup without a PIN marker', async when => {
    const record = JSON.stringify({
        ref: 'fixture', length: 4, salt: values['ton-storage-passcode-nacl'],
        encrypted: values['ton-storage-passcode-enc-key-fixture']
    });
    const key = await prepareInitialPinSetup();
    if (when === 'before') {
        values['ton-storage-previous-pin-record'] = record;
    }
    jest.mocked(getItemAsync).mockImplementationOnce(async () => {
        values['ton-storage-previous-pin-record'] = record;
        return key;
    });
    const onSet = jest.fn();
    await expect(encryptAndStoreAppKeyWithPasscode('246810', onSet)).rejects.toThrow();
    expect(getItemAsync).toHaveBeenCalledTimes(when === 'before' ? 0 : 1);
    expect(onSet).not.toHaveBeenCalled();
    expect(storage.set).not.toHaveBeenCalled();
    await checkSigningIdentity('1357');
});
