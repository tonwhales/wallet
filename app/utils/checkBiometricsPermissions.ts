import { authenticationInterruption } from '../storage/walletKeys';
import { Platform } from 'react-native';
import { PERMISSIONS, check } from 'react-native-permissions';
import * as LocalAuthentication from 'expo-local-authentication';
import { loadKeyStorageType, PasscodeState } from '../storage/secureStorage';

// Diagnose a failed unlock without launching another authentication prompt.
export async function checkBiometricsPermissions(passcodeState: PasscodeState | null, error?: unknown) {
    const hasPin = passcodeState === PasscodeState.Set;
    const interruption = authenticationInterruption(error);
    if (interruption === 'cancelled') {
        return hasPin ? 'use-passcode' : 'cancelled';
    }
    if (interruption === 'locked') {
        return hasPin ? 'use-passcode' : 'biometrics-cooldown';
    }
    const storageType = loadKeyStorageType();
    if (storageType === 'local-authentication') {
        return hasPin ? 'use-passcode' : 'none';
    }

    try {
        if (Platform.OS === 'android') {
            const level = await LocalAuthentication.getEnrolledLevelAsync();
            if (level !== LocalAuthentication.SecurityLevel.BIOMETRIC_STRONG && hasPin) {
                return 'use-passcode';
            }
        } else if (Platform.OS === 'ios') {
            const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
            if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
                const status = await check(PERMISSIONS.IOS.FACE_ID);
                if (status === 'limited') {
                    return 'biometrics-cooldown';
                }
                if (status !== 'granted') {
                    return 'biometrics-permission-check';
                }
            } else if (!types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT) && hasPin) {
                return 'use-passcode';
            }
        }
    } catch {
        // A failed permission query tells us nothing about the integrity of the keys.
        return hasPin ? 'use-passcode' : 'biometrics-permission-check';
    }
    return hasPin ? 'biometrics-setup-again' : 'corrupted';
}
