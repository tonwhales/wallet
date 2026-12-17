import { KeyPair, mnemonicToWalletKey } from "@ton/crypto";
import { BiometricKeyUnavailableError, decryptData } from "./secureStorage";

export type WalletKeys = {
    keyPair: KeyPair,
    mnemonics: string[]
}

export class SecureAuthenticationCancelledError extends Error {
    name = 'AuthenticationCancelled';

    constructor() {
        super('Authentication cancelled');
    }
}
export class SecureAuthenticationLockedError extends Error {}

// Both direct encryption and wallet unlock can receive native authentication errors.
export function authenticationInterruption(error: unknown) {
    if (!(error instanceof Error)) {
        return;
    }
    if (error instanceof SecureAuthenticationCancelledError
        || error.message.includes('User canceled the authentication')
        || error.message.includes('User canceled the operation')
        || error.message.includes('Unknown error (code: 5)') // Android BiometricPrompt.ERROR_CANCELED
        || error.message === 'Authentication canceled') {
        return 'cancelled';
    }
    if (error instanceof SecureAuthenticationLockedError
        || error.message === 'Could not authenticate the user' // Legacy Android hides the specific reason.
        || /\bLockout(?: permanent)?\b/.test(error.message)) {
        return 'locked';
    }
}

export class SecureFailedLoadKeysError extends Error {
    name = 'FailedToLoadKeys';

    constructor() {
        super('Unable to load wallet keys');
    }
}

export class SecureBiometricKeyInvalidatedError extends SecureFailedLoadKeysError { }

/**
 * @throws {SecureAuthenticationCancelledError} If the user cancels the authentication.
 * @throws {SecureFailedLoadKeysError} If unable to load wallet keys.
 * @returns {Promise<WalletKeys>}
 */
export async function loadWalletKeys(secretKeyEnc: Buffer, passcode?: string): Promise<WalletKeys> {
    try {
        let plainText = await decryptData(secretKeyEnc, passcode);
        let mnemonics = plainText.toString().split(' ');
        let walletKey = await mnemonicToWalletKey(mnemonics);
        return { keyPair: walletKey, mnemonics };
    } catch (e) {
        if (e instanceof BiometricKeyUnavailableError) {
            throw new SecureBiometricKeyInvalidatedError();
        }
        const interruption = authenticationInterruption(e);
        if (interruption === 'cancelled') {
            throw new SecureAuthenticationCancelledError();
        }
        if (interruption === 'locked') {
            throw new SecureAuthenticationLockedError();
        }
        throw new SecureFailedLoadKeysError();
    }
}
