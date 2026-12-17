import { Platform } from 'react-native';
import { check, request } from 'react-native-permissions';
import * as LocalAuthentication from 'expo-local-authentication';
import { loadKeyStorageType, PasscodeState } from '../storage/secureStorage';
import { checkBiometricsPermissions } from './checkBiometricsPermissions';

jest.mock('react-native', () => ({ Platform: { OS: 'ios' } }));
jest.mock('react-native-permissions', () => ({
    check: jest.fn(), request: jest.fn(), PERMISSIONS: { IOS: { FACE_ID: 'face' } }
}));
jest.mock('expo-local-authentication', () => ({
    supportedAuthenticationTypesAsync: jest.fn(), getEnrolledLevelAsync: jest.fn(),
    AuthenticationType: { FACIAL_RECOGNITION: 2, FINGERPRINT: 1 },
    SecurityLevel: { BIOMETRIC_STRONG: 3 }
}));
jest.mock('../storage/secureStorage', () => ({
    loadKeyStorageType: jest.fn(), PasscodeState: { Set: 'set' }
}));

beforeEach(() => {
    jest.resetAllMocks();
    Object.assign(Platform, { OS: 'ios' });
    jest.mocked(loadKeyStorageType).mockReturnValue('secure-store');
    jest.mocked(LocalAuthentication.supportedAuthenticationTypesAsync).mockResolvedValue([2]);
});

it.each(['denied', 'blocked', 'unavailable'] as const)('avoids a second Face ID prompt when %s', async status => {
    jest.mocked(check).mockResolvedValue(status);
    expect(await checkBiometricsPermissions(PasscodeState.Set)).toBe('biometrics-permission-check');
    expect(check).toHaveBeenCalledWith('face');
    expect(request).not.toHaveBeenCalled();
});

it('keeps PIN fallback available on probe failure and avoids a false corruption alert', async () => {
    jest.mocked(check).mockRejectedValue(Error());
    expect(await checkBiometricsPermissions(PasscodeState.Set)).toBe('use-passcode');
    expect(await checkBiometricsPermissions(null)).toBe('biometrics-permission-check');
});

it('skips the Face ID probe on Touch ID devices', async () => {
    jest.mocked(LocalAuthentication.supportedAuthenticationTypesAsync).mockResolvedValue([1]);
    expect(await checkBiometricsPermissions(PasscodeState.Set)).toBe('biometrics-setup-again');
    expect(check).not.toHaveBeenCalled();
});

it.each([0, 1, 2, 3])('checks Android enrollment level %i for legacy stores', async level => {
    Object.assign(Platform, { OS: 'android' });
    jest.mocked(loadKeyStorageType).mockReturnValue('key-store');
    jest.mocked(LocalAuthentication.getEnrolledLevelAsync).mockResolvedValue(level);
    expect(await checkBiometricsPermissions(PasscodeState.Set)).toBe(level === 3 ? 'biometrics-setup-again' : 'use-passcode');
});

it.each([
    'User canceled the operation.',
    'Could not Authenticate the user: User canceled the authentication. Cancel',
    'Unknown error (code: 5). Cancelled',
    'Authentication canceled'
])('does not suggest a reset on cancellation: %s', async message => {
    expect(await checkBiometricsPermissions(null, Error(message))).toBe('cancelled');
    expect(await checkBiometricsPermissions(PasscodeState.Set, Error(message))).toBe('use-passcode');
    expect(check).not.toHaveBeenCalled();
});

it.each(['Lockout', 'Lockout permanent'])('keeps biometrics configured on %s', async reason => {
    const error = Error('Could not Authenticate the user: ' + reason + '. Try again later');
    expect(await checkBiometricsPermissions(null, error)).toBe('biometrics-cooldown');
    expect(await checkBiometricsPermissions(PasscodeState.Set, error)).toBe('use-passcode');
    expect(check).not.toHaveBeenCalled();
});
