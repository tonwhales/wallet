import { getCurrentAddress } from '../../storage/appState';
import {
    BiometricsState, getBiometricsState, getPasscodeState, loadKeyStorageRef,
    loadKeyStorageType, migrateAndroidKeyStore, PasscodeState
} from '../../storage/secureStorage';
import { storage } from '../../storage/storage';
import * as KeyStore from '../../storage/modules/KeyStore';
import type { WalletKeys } from '../../storage/walletKeys';

export async function runKeyStoreMigration(
    authenticate: () => Promise<{ keys: WalletKeys, passcode: string }>,
    setBiometricsState: (state: BiometricsState) => void
): Promise<'setup' | 'done'> {
    const ref = loadKeyStorageRef();
    const account = getCurrentAddress();
    const passcodeSet = getPasscodeState() === PasscodeState.Set;
    const requireSource = () => {
        if (loadKeyStorageRef() !== ref || loadKeyStorageType() !== 'key-store'
            || (getPasscodeState() === PasscodeState.Set) !== passcodeSet
            || !getCurrentAddress().address.equals(account.address)) {
            throw Error('Wallet changed during migration');
        }
    };
    const strong = await KeyStore.getEnrolledLevelAsync() === KeyStore.SecurityLevel.BIOMETRIC;
    requireSource();
    if (!strong && !passcodeSet) {
        return 'setup';
    }
    const result = passcodeSet ? await authenticate() : undefined;
    requireSource();
    if (passcodeSet && (!result?.passcode || !account.publicKey.equals(result.keys.keyPair.publicKey))) {
        throw Error('Unable to verify wallet identity');
    }
    if (strong) {
        await migrateAndroidKeyStore(result?.passcode);
    } else {
        // PIN access is verified. Keep the legacy key intact until biometrics can be enabled.
        if (getBiometricsState() !== BiometricsState.DontUse) {
            setBiometricsState(BiometricsState.NotSet);
        }
        storage.set('key-store-migrated', true);
        if (!storage.getBoolean('key-store-migrated')) {
            throw Error('Unable to persist PIN fallback');
        }
    }
    return 'done';
}
