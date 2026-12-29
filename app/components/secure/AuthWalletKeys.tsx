import React, { createContext, memo, MutableRefObject, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Animated, { BaseAnimationBuilder, EntryExitAnimationFunction, FadeOutUp, SlideInDown } from 'react-native-reanimated';
import { Alert, Platform, StyleProp, ViewStyle } from 'react-native';
import { SecureAuthenticationCancelledError, SecureBiometricKeyInvalidatedError, WalletKeys } from '../../storage/walletKeys';
import { PasscodeInput } from '../passcode/PasscodeInput';
import { t } from '../../i18n/t';
import { withWipeWarning } from '../../engine/solana/wipeWarning';
import { PasscodeState, getBiometricsState, BiometricsState, getPasscodeState, getPasscodeLength } from '../../storage/secureStorage';
import { getAppState, getCurrentAddress } from '../../storage/appState';
import { warn } from '../../utils/log';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { storage } from '../../storage/storage';
import { useActionSheet } from '@expo/react-native-action-sheet';
import { openSettings } from 'react-native-permissions';
import { checkBiometricsPermissions } from '../../utils/checkBiometricsPermissions';
import { useTypedNavigation } from '../../utils/useTypedNavigation';
import { useBiometricsState, useSetBiometricsState, useTheme } from '../../engine/hooks';
import { useLogoutAndReset } from '../../engine/hooks/accounts/useLogoutAndReset';
import { CloseButton } from '../navigation/CloseButton';
import { SelectedAccount } from '../../engine/types';
import { useAppBlur } from '../AppBlurContext';
import { loadAccountKeys, WalletIdentityMismatchError } from '../../utils/walletAuth';
import { markBiometricsReenablePending, offerBiometricsReenable } from '../../utils/biometricsReenable';

export const lastAuthKey = 'lastAuthenticationAt';

// Save last successful auth time
export function updateLastAuthTimestamp() {
    storage.set(lastAuthKey, Date.now());
}

// Get last successful auth time
export function getLastAuthTimestamp() {
    return storage.getNumber(lastAuthKey);
}

type EnteringAnimation = BaseAnimationBuilder
    | typeof BaseAnimationBuilder
    | EntryExitAnimationFunction

export type AuthParams = {
    backgroundColor?: string,
    paddingTop?: number,
    cancelable?: boolean,
    useBiometrics?: boolean,
    passcodeLength?: number,
    showResetOnMaxAttempts?: boolean,
    description?: string,
    enteringAnimation?: EnteringAnimation,
    containerStyle?: StyleProp<ViewStyle>,
    selectedAccount?: SelectedAccount
}

export enum AuthRejectReason {
    Canceled = 'canceled',
    InProgress = 'in-progress',
    PasscodeNotSet = 'passcode-not-set',
    NoPasscode = 'no-passcode',
    IdentityMismatch = 'identity-mismatch',
}

export type AuthProps =
    | {
        returns: 'keysWithPasscode',
        promise: { resolve: (res: { keys: WalletKeys, passcode: string }) => void, reject: (reason?: AuthRejectReason) => void }
        params?: AuthParams
    } |
    {
        returns: 'keysOnly',
        promise: { resolve: (keys: WalletKeys) => void, reject: (reason?: AuthRejectReason) => void }
        params?: AuthParams
    }

export type AuthWalletKeysType = {
    authenticate: (style?: AuthParams) => Promise<WalletKeys>,
    authenticateWithPasscode: (style?: AuthParams) => Promise<{ keys: WalletKeys, passcode: string }>
}

export const AuthWalletKeysContext = createContext<AuthWalletKeysType | null>(null);

export const AuthWalletKeysContextProvider = memo((props: { children?: any }) => {
    const navigation = useTypedNavigation();
    const { showActionSheetWithOptions } = useActionSheet();
    const { setAuthInProgress } = useAppBlur();
    const safeAreaInsets = useSafeAreaInsets();
    const theme = useTheme();
    const logOutAndReset = useLogoutAndReset();
    const biometricsState = useBiometricsState();
    const setBiometricsState = useSetBiometricsState();

    const [auth, setAuth] = useState<AuthProps | null>(null);
    const [attempts, setAttempts] = useState(0);

    const authenticate = useCallback(async (style?: AuthParams) => {

        // Reject previous auth promise
        if (auth) {
            auth.promise.reject(AuthRejectReason.InProgress);
        }

        // Clear previous auth
        setAuth(null);

        const passcodeState = getPasscodeState();
        const biometricsState = getBiometricsState();
        const useBiometrics = (biometricsState === BiometricsState.InUse || biometricsState === null);
        const passcodeLength = getPasscodeLength();

        const selectedAccount = style?.selectedAccount ?? getCurrentAddress();

        // Try to authenticate with biometrics
        // If biometrics are not available, shows proper alert to user or throws an error
        if (useBiometrics) {
            try {
                setAuthInProgress(true);
                const keys = await loadAccountKeys(selectedAccount);
                if (biometricsState === null) {
                    setBiometricsState(BiometricsState.InUse);
                }

                updateLastAuthTimestamp();

                return keys;
            } catch (e) {
                if (e instanceof WalletIdentityMismatchError) {
                    throw e;
                }
                if (e instanceof SecureAuthenticationCancelledError) {
                    // If cancelled - do nothing
                } else {
                    const keyInvalidated = e instanceof SecureBiometricKeyInvalidatedError;
                    if (keyInvalidated) {
                        markBiometricsReenablePending();
                        setBiometricsState(BiometricsState.NotSet);
                    }

                    // Check permissions
                    const permissionsRes = (keyInvalidated && passcodeState === PasscodeState.Set)
                        ? 'use-passcode'
                        : await checkBiometricsPermissions(passcodeState, e);

                    // Biometrics permission is not granted or blocked
                    if (permissionsRes === 'biometrics-permission-check') {
                        Alert.alert(
                            t('security.auth.biometricsPermissionCheck.title'),
                            t('security.auth.biometricsPermissionCheck.message'),
                            [
                                {
                                    text: passcodeState === PasscodeState.Set
                                        ? t('security.auth.biometricsPermissionCheck.authenticate')
                                        : t('common.cancel'),
                                },
                                {
                                    text: t('security.auth.biometricsPermissionCheck.openSettings'),
                                    onPress: () => openSettings()
                                }
                            ]
                        );
                    }
                    //  Biometrics permission is granted but corrupted or not set up
                    else if (permissionsRes === 'biometrics-setup-again') {
                        // ask to setup again, but fallback to passcode and reset biometrics
                        setBiometricsState(BiometricsState.NotSet);
                        Alert.alert(
                            t('security.auth.biometricsSetupAgain.title'),
                            t('security.auth.biometricsSetupAgain.message'),
                            [
                                {
                                    text: t('security.auth.biometricsSetupAgain.authenticate'),
                                },
                            ]
                        );
                    }
                    // Too much attempts 
                    else if (permissionsRes === 'biometrics-cooldown') {
                        Alert.alert(
                            t('security.auth.biometricsCooldown.title'),
                            t('security.auth.biometricsCooldown.message'),
                            [{ text: t('common.ok') }]
                        );
                    }
                    // Biometrics permission is granted but corrupted or not set up and no passcode set
                    else if (permissionsRes === 'corrupted') {
                        const appState = getAppState();
                        await new Promise<void>(resolve => {
                            Alert.alert(
                                t('security.auth.biometricsCorrupted.title'),
                                withWipeWarning(appState.addresses.length > 1
                                    ? t('security.auth.biometricsCorrupted.messageLogout')
                                    : t('security.auth.biometricsCorrupted.message')),
                                [
                                    { text: t('common.cancel'), style: 'cancel', onPress: () => resolve() },
                                    {
                                        text: appState.addresses.length > 1
                                            ? t('security.auth.biometricsCorrupted.logout')
                                            : t('security.auth.biometricsCorrupted.restore'),
                                        onPress: () => {
                                            resolve();
                                            navigation.navigateAndReplaceAll('Welcome');
                                            logOutAndReset(true);
                                        },
                                        style: 'destructive'
                                    },
                                ]
                            );
                        });
                        throw Error('Failed to load keys, reason: storage corrupted');
                    }

                }
            } finally {
                setAuthInProgress(false);
            }
        }

        // Fallback to passcode if biometrics is not set or unavailable (checked before)
        if (passcodeState === PasscodeState.Set) {
            return new Promise<WalletKeys>((resolve, reject) => {

                const resolveWithTimestamp = async (keys: WalletKeys) => {
                    updateLastAuthTimestamp();
                    resolve(keys);
                };

                setAuth({ returns: 'keysOnly', promise: { resolve: resolveWithTimestamp, reject }, params: { showResetOnMaxAttempts: true, ...style, selectedAccount, useBiometrics, passcodeLength } });
            });
        }

        throw Error('Failed to load keys');
    }, [auth]);

    // Passcode only auth
    const authenticateWithPasscode = useCallback((style?: AuthParams) => {

        // Reject previous auth promise
        if (auth) {
            auth.promise.reject(AuthRejectReason.InProgress);
        }

        // Clear previous auth
        setAuth(null);

        const passcodeLength = getPasscodeLength();

        return new Promise<{ keys: WalletKeys, passcode: string }>((resolve, reject) => {
            const passcodeState = getPasscodeState();
            if (passcodeState !== PasscodeState.Set) {
                reject(AuthRejectReason.PasscodeNotSet);
                return;
            }

            const resolveWithTimestamp = async (res: {
                keys: WalletKeys;
                passcode: string;
            }) => {
                updateLastAuthTimestamp();
                resolve(res);
            }

            setAuth({ returns: 'keysWithPasscode', promise: { resolve: resolveWithTimestamp, reject }, params: { showResetOnMaxAttempts: true, ...style, selectedAccount: style?.selectedAccount ?? getCurrentAddress(), useBiometrics: false, passcodeLength } });
        });
    }, [auth]);

    const fullResetActionSheet = useCallback(() => {
        const options = [t('common.cancel'), t('deleteAccount.logOutAndDelete')];
        const destructiveButtonIndex = 1;
        const cancelButtonIndex = 0;

        showActionSheetWithOptions({
            title: t('confirm.logout.title'),
            message: withWipeWarning(t('confirm.logout.message')),
            options,
            destructiveButtonIndex,
            cancelButtonIndex,
        }, (selectedIndex?: number) => {
            switch (selectedIndex) {
                case 1:
                    navigation.navigateAndReplaceAll('Welcome');
                    logOutAndReset(true);
                    break;
                case cancelButtonIndex:
                // Canceled
                default:
                    break;
            }
        });
    }, [logOutAndReset]);

    useEffect(() => {
        setAttempts(0);
    }, [auth]);

    const canRetryBiometrics = !!auth && (
        auth.params?.useBiometrics
        && auth.returns === 'keysOnly'
        && biometricsState === BiometricsState.InUse
    );

    const rejectMismatchedSigner = (request: AuthProps) => {
        request.promise.reject(AuthRejectReason.IdentityMismatch);
        setAuth(current => current === request ? null : current);
        Alert.alert(t('errors.secureStorageError.title'), t('errors.secureStorageError.message'));
    };

    const retryBiometrics = async () => {
        if (!canRetryBiometrics) {
            return;
        }
        try {
            // Only the system prompt keeps the app from being blurred, not the PIN pad itself
            setAuthInProgress(true);
            const acc = auth.params?.selectedAccount ?? getCurrentAddress();
            const keys = await loadAccountKeys(acc);
            auth.promise.resolve(keys);
            // Remove auth view
            setAuth(current => current === auth ? null : current);
        } catch (e) {
            if (e instanceof WalletIdentityMismatchError) {
                rejectMismatchedSigner(auth);
            } else if (e instanceof SecureAuthenticationCancelledError) {
                return;
            } else {
                Alert.alert(t('secure.onBiometricsError'));
                warn('Failed to load wallet keys');
            }
        } finally {
            setAuthInProgress(false);
        }
    };

    return (
        <AuthWalletKeysContext.Provider value={{ authenticate, authenticateWithPasscode }}>
            {props.children}
            {auth !== null && (
                <Animated.View
                    style={[
                        {
                            position: 'absolute', left: 0, right: 0, bottom: 0, top: 0,
                            backgroundColor: auth.params?.backgroundColor ?? theme.backgroundPrimary,
                            flexGrow: 1,
                            justifyContent: 'center',
                            alignItems: 'center',
                            paddingTop: auth.params?.paddingTop ?? 0,
                            paddingBottom: safeAreaInsets.bottom === 0 ? 120 : safeAreaInsets.bottom,
                        },
                        auth.params?.containerStyle
                    ]}
                    exiting={FadeOutUp}
                    entering={auth.params?.enteringAnimation || SlideInDown}
                >
                    <PasscodeInput
                        style={{ marginTop: 49 }}
                        title={t('security.passcodeSettings.enterCurrent')}
                        description={auth.params?.description}
                        onEntered={async (pass) => {
                            if (!pass) {
                                auth.promise.reject(AuthRejectReason.NoPasscode);
                                setAuth(current => current === auth ? null : current);
                                return;
                            }

                            try {
                                const keys = await loadAccountKeys(auth.params?.selectedAccount ?? getCurrentAddress(), pass);
                                if (auth.returns === 'keysWithPasscode') {
                                    auth.promise.resolve({ keys, passcode: pass });
                                } else {
                                    auth.promise.resolve(keys);
                                }
                            } catch (error) {
                                if (error instanceof WalletIdentityMismatchError) {
                                    rejectMismatchedSigner(auth);
                                    return;
                                }
                                // Using setTimeout here is critical to prevent UI jumps/flickering.
                                // Direct state updates (setAttempts) during error handling would conflict with
                                // the PasscodeInput's error animation, causing visual artifacts.
                                // By deferring the state update to the next event loop, we allow the error
                                // animation to complete smoothly before updating the parent component state.
                                setTimeout(() => {
                                    setAttempts(value => value + 1);
                                });
                                
                                // TODO: think about destroying keys after 30 attempts

                                throw Error('Failed to load keys');
                            }

                            void offerBiometricsReenable(pass, setBiometricsState);

                            // Remove auth view
                            setAuth(current => current === auth ? null : current);
                        }}
                        onLogoutAndReset={
                            (auth.params?.showResetOnMaxAttempts
                                && attempts > 4
                            )
                                ? fullResetActionSheet
                                : undefined
                        }
                        passcodeLength={auth.params?.passcodeLength}
                        onRetryBiometrics={canRetryBiometrics ? retryBiometrics : undefined}
                        withLoader
                    />
                    {auth.params?.cancelable && (
                        <CloseButton
                            onPress={() => {
                                auth.promise.reject(AuthRejectReason.Canceled);
                                setAuth(current => current === auth ? null : current);
                            }}
                            style={{
                                position: 'absolute',
                                top: Platform.OS === 'android'
                                    ? safeAreaInsets.top + 24 + (auth.params?.paddingTop ?? 0)
                                    : 24 + (auth.params?.paddingTop ?? 0),
                                right: 16,
                            }}
                        />
                    )}
                </Animated.View>
            )}
        </AuthWalletKeysContext.Provider>
    );
});
AuthWalletKeysContextProvider.displayName = 'AuthWalletKeysContextProvider';

export function useKeysAuth() {
    const context = useContext(AuthWalletKeysContext);
    if (!context) {
        throw new Error('useKeysAuth must be used within a AuthWalletKeysContextProvider');
    }
    return context;
}