import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { getSecureRandomBytes, openBox, pbkdf2_sha512, sealBox } from '@ton/crypto';
import { storage } from "./storage";
import * as LocalAuthentication from 'expo-local-authentication';
import * as KeyStore from './modules/KeyStore';

export const passcodeStateKey = 'passcode-state';
export const passcodeSaltKey = 'ton-storage-passcode-nacl';
export const passcodeEncKey = 'ton-storage-passcode-enc-key-';
export const passcodeLengthKey = 'passcode-length';

export const biometricsEncKey = 'ton-biometrics-enc-key';
export const biometricsStateKey = 'biometrics-state';
export const biometricsReenablePendingKey = 'biometrics-reenable-pending';

export class BiometricKeyUnavailableError extends Error {
    name = 'BiometricKeyUnavailable';

    constructor() {
        super('Biometric key unavailable');
    }
}

export enum BiometricsState {
    NotSet = 'not-set',
    DontUse = 'dont-use',
    InUse = 'in-use',
}
export enum PasscodeState {
    NotSet = 'not-set',
    Set = 'set',
}

export function loadKeyStorageType(): 'secure-store' | 'local-authentication' | 'key-store' {
    let kind = storage.getString('ton-storage-kind');

    // Legacy
    if (!kind) {
        if (storage.getBoolean('ton-bypass-encryption')) {
            return 'local-authentication';
        } else {
            return 'secure-store';
        }
    }

    if (kind === 'local-authentication') {
        return 'local-authentication';
    }
    if (kind === 'secure-store') {
        return 'secure-store';
    }
    if (kind === 'key-store') {
        return 'key-store';
    }
    throw Error('Storage type invalid');
}

export function loadKeyStorageRef() {
    let ref = storage.getString('ton-storage-ref');
    if (ref) {
        return ref;
    } else {
        return 'ton-application-key-v5'; // Legacy
    }
}

// MMKV writes one value at a time. Until the backup is removed, the previous
// encrypted PIN record is authoritative, even after a process restart.
const previousPinKey = 'ton-storage-previous-pin-record';

type PinRecord = {
    ref: string | undefined;
    salt: string;
    encrypted: string;
    length: number;
};

function previousPin(ref: string | undefined): PinRecord | undefined {
    const saved = storage.getString(previousPinKey);
    if (!saved) {
        return undefined;
    }
    try {
        const record: Partial<PinRecord> | null = JSON.parse(saved);
        if (record?.ref === ref && typeof record?.salt === 'string' && record.salt &&
            typeof record.encrypted === 'string' && record.encrypted &&
            typeof record.length === 'number' && Number.isSafeInteger(record.length) && record.length > 0) {
            return { ref, salt: record.salt, encrypted: record.encrypted, length: record.length };
        }
    } catch {
        // A corrupt backup cannot be used to decrypt the key. Try the stored record.
    }
    return undefined;
}

export function getPasscodeLength() {
    return previousPin(storage.getString('ton-storage-ref'))?.length ?? storage.getNumber(passcodeLengthKey) ?? 6;
}

function readPin(): PinRecord {
    const ref = storage.getString('ton-storage-ref');
    const previous = previousPin(ref);
    if (previous) {
        return previous;
    }
    const salt = storage.getString(passcodeSaltKey);
    const encrypted = storage.getString(passcodeEncKey + ref);
    if (!salt || !encrypted) {
        throw Error(!salt ? 'Salt not found' : 'EncPassKey not found');
    }
    return { ref, salt, encrypted, length: storage.getNumber(passcodeLengthKey) ?? 6 };
}

export async function getApplicationKey(passcode?: string) {
    if (passcode) {
        const { salt, encrypted } = readPin();
        return doDecryptWithPasscode(passcode, salt, Buffer.from(encrypted, 'base64'));
    }

    const storageType = loadKeyStorageType();
    const ref = loadKeyStorageRef();

    // Local authentication
    if (storageType === 'local-authentication') {
        let supportedAuthTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
        if (supportedAuthTypes.length > 0) {
            let authRes = await LocalAuthentication.authenticateAsync();
            if (!authRes.success) {
                // Ignore device not being secured with a PIN, pattern or password.
                if (authRes.error !== 'not_enrolled') {
                    throw Error('Authentication canceled');
                }
            }
        }
        // Read from keystore
        let key = (!!storage.getString('ton-storage-kind')) ? 'ton-storage-key-' + ref : ref; // Legacy hack
        const ex = storage.getString(key);
        if (!ex) {
            throw Error('Broken keystore');
        }
        return Buffer.from(ex, 'base64');
    }

    // Secure Store
    if (storageType === 'secure-store') {
        let ex = await SecureStore.getItemAsync(ref);
        if (!ex) {
            throw new BiometricKeyUnavailableError();
        }
        return Buffer.from(ex, 'base64');
    }

    // Keystore
    if (storageType === 'key-store') {
        let ex = await KeyStore.getItemAsync(ref);
        if (!ex) {
            throw Error('Broken keystore');
        }
        return Buffer.from(ex, 'base64');
    }

    throw Error('Broken keystore');
}

async function doEncrypt(key: Buffer, data: Buffer) {
    const nonce = await getSecureRandomBytes(24);
    const sealed = sealBox(data, nonce, key);
    return Buffer.concat([nonce, sealed]);
}

export async function migrateAndroidKeyStore(passcode?: string) {

    // Pre-flight checks
    if (Platform.OS !== 'android') {
        return;
    }

    const ref = storage.getString('ton-storage-ref');
    if (!ref || loadKeyStorageType() !== 'key-store') {
        throw Error('Invalid ref');
    }

    const requireSource = () => {
        if (storage.getString('ton-storage-ref') !== ref || loadKeyStorageType() !== 'key-store') {
            throw Error('Wallet changed during key migration');
        }
    };
    const appKey = await getApplicationKey(passcode);
    requireSource();
    if (appKey.length !== 32) {
        throw Error('Invalid application key');
    }
    const encoded = appKey.toString('base64');
    await SecureStore.setItemAsync(ref, encoded, { requireAuthentication: true });
    requireSource();
    // Exercise the same native read as the next unlock before switching stores.
    // A cancelled prompt or unreadable copy leaves the legacy store authoritative.
    const stored = await SecureStore.getItemAsync(ref);
    requireSource();
    if (stored !== encoded) {
        throw Error('Unable to verify migrated key');
    }
    storage.set('ton-storage-kind', 'secure-store');
    if (storage.getString('ton-storage-kind') !== 'secure-store') {
        throw Error('Unable to complete key migration');
    }
    storage.set('key-store-migrated', true);
}

function requireCurrentKey(ref: string) {
    if (storage.getString('ton-storage-ref') !== ref) {
        throw Error('Wallet changed during key setup');
    }
}

function writePin(record: PinRecord) {
    const { ref, salt, encrypted, length } = record;
    const encryptedKey = passcodeEncKey + ref;
    storage.set(passcodeSaltKey, salt);
    storage.set(encryptedKey, encrypted);
    storage.set(passcodeLengthKey, length);
    if (storage.getString(passcodeSaltKey) !== salt || storage.getString(encryptedKey) !== encrypted
        || storage.getNumber(passcodeLengthKey) !== length) {
        throw Error('PIN write failed');
    }
}

export async function encryptAndStoreAppKeyWithBiometrics(passcode: string) {
    const ref = storage.getString('ton-storage-ref');
    if (!ref || !passcode) {
        throw Error('Biometric setup requires a wallet and PIN');
    }

    // Re-enrollment can replace an invalidated biometric item. Keep PIN access
    // and publish the storage kind only after the native write succeeds.
    const appKey = await getApplicationKey(passcode);
    requireCurrentKey(ref);
    try {
        await SecureStore.deleteItemAsync(ref);
    } catch {
        // The previous item may already be gone.
    }
    requireCurrentKey(ref);
    await SecureStore.setItemAsync(ref, appKey.toString('base64'), {
        requireAuthentication: true,
        keychainAccessible: SecureStore.WHEN_PASSCODE_SET_THIS_DEVICE_ONLY
    });
    requireCurrentKey(ref);
    storage.set('ton-storage-kind', 'secure-store');
    if (storage.getString('ton-storage-kind') !== 'secure-store') {
        throw Error('Unable to complete biometric setup');
    }
}

// Onboarding reads MMKV directly and may remove the legacy plaintext key as
// soon as setup returns. Persist the marker before notifying the UI.
function finishPinSetup(setPasscodeState: (state: PasscodeState) => void) {
    storePasscodeState(PasscodeState.Set);
    if (getPasscodeState() !== PasscodeState.Set) {
        throw Error('PIN state write failed');
    }
    setPasscodeState(PasscodeState.Set);
}

export async function encryptAndStoreAppKeyWithPasscode(
    passcode: string,
    setPasscodeState: (state: PasscodeState) => void
) {
    try {
        const ref = storage.getString('ton-storage-ref');
        if (!ref || getPasscodeState() === PasscodeState.Set || previousPin(ref)) {
            throw Error('Initial PIN setup requires a wallet without an active PIN');
        }
        const appKey = await getApplicationKey();
        const { key, salt } = await generateKeyFromPasscode(passcode);
        const encrypted = (await doEncrypt(key, appKey)).toString('base64');
        requireCurrentKey(ref);
        // A pending PIN change must be retried with the previous PIN, even
        // if its journal appeared while the native prompt was open.
        if (getPasscodeState() === PasscodeState.Set || previousPin(ref)) {
            throw Error('PIN changed during setup');
        }
        writePin({ ref, salt, encrypted, length: passcode.length });
        finishPinSetup(setPasscodeState);
    } catch (e) {
        throw Error('Failed to encrypt and store app key with passcode');
    }
}

export async function generateNewKeyAndEncryptWithPasscode(
    data: Buffer,
    passcode: string,
    setPasscodeState: (state: PasscodeState) => void
) {
    try {
        const previousRef = storage.getString('ton-storage-ref');
        const ref = (await getSecureRandomBytes(32)).toString('hex');
        const privateKey = await getSecureRandomBytes(32);
        const { key, salt } = await generateKeyFromPasscode(passcode);
        const encrypted = (await doEncrypt(key, privateKey)).toString('base64');
        const ciphertext = await doEncrypt(privateKey, data);

        if (storage.getString('ton-storage-ref') !== previousRef) {
            throw Error('Wallet changed during key setup');
        }
        writePin({ ref, salt, encrypted, length: passcode.length });
        storage.set('ton-storage-ref', ref);
        requireCurrentKey(ref);
        finishPinSetup(setPasscodeState);
        return ciphertext;
    } catch (e) {
        throw Error('Failed to generate new key and encrypt data');
    }
}

export async function encryptData(data: Buffer, passcode?: string) {
    const key = await getApplicationKey(passcode);
    const nonce = await getSecureRandomBytes(24);
    const sealed = sealBox(data, nonce, key);
    return Buffer.concat([nonce, sealed]);
}

export async function decryptData(data: Buffer, passcode?: string) {
    const key = await getApplicationKey(passcode);
    let nonce = data.slice(0, 24);
    let cypherData = data.slice(24);
    let res = openBox(cypherData, nonce, key);
    if (!res) {
        throw Error('Unable to decrypt data');
    }
    return res;
}

export async function generateKeyFromPasscode(pass: string, nacl?: string) {
    if (typeof pass !== 'string') {
        throw Error('Invalid password');
    }

    const salt = nacl ?? (await getSecureRandomBytes(32)).toString('hex');
    const iterations = 100000;
    const keyLength = 32; // 256 bits

    const derivedKey = await pbkdf2_sha512(
        pass,
        salt,
        iterations,
        keyLength
    );

    return { key: derivedKey, salt };
}

export async function doDecryptWithPasscode(pass: string, salt: string, data: Buffer) {
    const passKey = await generateKeyFromPasscode(pass, salt);
    let nonce = data.slice(0, 24);
    let cypherData = data.slice(24);
    let res = openBox(cypherData, nonce, passKey.key);
    if (!res) {
        throw Error('Unable to decrypt data');
    }
    return res;
}

export async function updatePasscode(prevPasscode: string, newPasscode: string, setPasscodeState: (state: PasscodeState) => void) {
    try {
        const original = readPin();
        const appKey = await doDecryptWithPasscode(prevPasscode, original.salt, Buffer.from(original.encrypted, 'base64'));
        const { salt, key } = await generateKeyFromPasscode(newPasscode);
        const encrypted = (await doEncrypt(key, appKey)).toString('base64');

        // Reject a stale change if another request completed during key derivation.
        const backup = JSON.stringify(original);
        if (JSON.stringify(readPin()) !== backup) {
            throw Error('PIN record changed');
        }
        if (storage.getString(previousPinKey) !== backup) {
            storage.set(previousPinKey, backup);
        }
        if (storage.getString(previousPinKey) !== backup) {
            throw Error('PIN backup failed');
        }
        writePin({ ref: original.ref, salt, encrypted, length: newPasscode.length });
        storage.delete(previousPinKey);
        if (storage.getString(previousPinKey)) {
            throw Error('PIN commit failed');
        }
        setPasscodeState(PasscodeState.Set);
    } catch (e) {
        throw Error('Unable to migrate to new passcode');
    }
}

export function getPasscodeState() {
    return (storage.getString(passcodeStateKey) ?? null) as PasscodeState | null;
}

export function storePasscodeState(state: PasscodeState) {
    storage.set(passcodeStateKey, state);
}

export function getBiometricsState() {
    return (storage.getString(biometricsStateKey) ?? null) as BiometricsState | null;
}

export function storeBiometricsState(state: BiometricsState) {
    storage.set(biometricsStateKey, state);
}
