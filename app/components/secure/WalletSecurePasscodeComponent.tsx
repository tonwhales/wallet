import * as React from 'react';
import { Alert, Platform, StyleSheet, View } from 'react-native';
import { getAppState, getCurrentAddress, markAddressSecured } from '../../storage/appState';
import { appendWalletVersions } from '../../storage/appendWalletVersions';
import { t } from '../../i18n/t';
import { withWipeWarning } from '../../engine/solana/wipeWarning';
import { systemFragment } from '../../systemFragment';
import { deriveUtilityKey } from '../../storage/utilityKeys';
import { useTypedNavigation } from '../../utils/useTypedNavigation';
import { PasscodeSetup } from '../passcode/PasscodeSetup';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { WalletSecureComponent } from './WalletSecureComponent';
import { DeviceEncryption, getDeviceEncryption } from '../../storage/getDeviceEncryption';
import { LoadingIndicator } from '../LoadingIndicator';
import { BiometricsState, PasscodeState, encryptData, generateNewKeyAndEncryptWithPasscode, getBiometricsState, getPasscodeState, loadKeyStorageRef } from '../../storage/secureStorage';
import { useCallback, useEffect, useState } from 'react';
import { checkBiometricsPermissions } from '../../utils/checkBiometricsPermissions';
import { AuthRejectReason, useKeysAuth } from './AuthWalletKeys';
import { mnemonicToWalletKey } from '@ton/crypto';
import { useNetwork, useBounceableWalletFormat, useSetAppState, useSetPasscodeState, useTheme } from '../../engine/hooks';
import { useLogoutAndReset } from '../../engine/hooks/accounts/useLogoutAndReset';
import { openSettings } from 'react-native-permissions';
import { ScreenHeader } from '../ScreenHeader';
import { WalletVersions } from '../../engine/types';
import { MixpanelEvent, trackEvent } from '../../analytics/mixpanel';
import { RegistrationMethod, trackAppsFlyerEvent } from '../../analytics/appsflyer';
import { AppsFlyerEvent } from '../../analytics/appsflyer';
import { MaestraEvent, trackMaestraEvent } from '../../analytics/maestra';

export const WalletSecurePasscodeComponent = systemFragment((props: {
    mnemonics: string,
    import: boolean,
    onBack?: () => void,
    additionalWallet?: boolean,
    ledger?: boolean,
    versions?: WalletVersions[];
}) => {
    const { import: isImport, additionalWallet, ledger, versions: initVersions } = props;
    const theme = useTheme();
    const { isTestnet } = useNetwork();
    const navigation = useTypedNavigation();
    const authContext = useKeysAuth();
    const setAppState = useSetAppState();
    const logOutAndReset = useLogoutAndReset();
    const setPascodeState = useSetPasscodeState();
    const [, setBounceable] = useBounceableWalletFormat();
    const [versions] = useState(initVersions ?? [WalletVersions.v5R1]);

    const [state, setState] = useState<{ passcode: string, deviceEncryption: DeviceEncryption }>();
    const [loading, setLoading] = useState(false);

    const saveVersions = useCallback((publicKey: Buffer, utilityKey: Buffer, secretKeyEnc: Buffer) => {
        const previous = getAppState();
        const next = appendWalletVersions(previous, { publicKey, utilityKey, secretKeyEnc }, versions, isTestnet);
        setAppState(next, isTestnet);
        for (const account of next.addresses.slice(previous.addresses.length)) {
            markAddressSecured(account.address);
        }
    }, [isTestnet, setAppState, versions]);

    const onComplete = useCallback(() => {
        const address = getCurrentAddress();
        markAddressSecured(address.address);

        const event = isImport ? MixpanelEvent.WalletSeedImported : MixpanelEvent.WalletNewSeedCreated;
        const registrationMethod = isImport ? RegistrationMethod.Import : RegistrationMethod.Create;
        trackEvent(event, { isTestnet, additionalWallet }, isTestnet, true);

        if (isImport && !isTestnet) {
            trackMaestraEvent(MaestraEvent.WalletSeedImported, { walletID: address.address.toString() });
        }

        if (!additionalWallet && !(isImport && isTestnet)) {
            trackAppsFlyerEvent(AppsFlyerEvent.CompletedRegistration, {
                method: registrationMethod
            });
        }

        navigation.navigateAndReplaceAll('Home', { ledger });
    }, [additionalWallet, isImport, isTestnet, ledger]);

    // Reuse the current encryption key when adding an account.
    useEffect(() => {
        const appState = getAppState();
        if (appState.addresses.length <= 0) {
            return;
        }
        (async () => {
            setLoading(true);
            try {
                // Encrypted token
                let secretKeyEnc: Buffer | undefined = undefined;

                const ref = loadKeyStorageRef();
                // Authenticate
                const passcodeState = getPasscodeState();
                const biometricsState = getBiometricsState();
                const useBiometrics = (biometricsState === BiometricsState.InUse);

                const tryPasscode = async () => {
                    const authRes = await authContext.authenticateWithPasscode({ cancelable: true });
                    if (authRes) {
                        secretKeyEnc = await encryptData(Buffer.from(props.mnemonics), authRes.passcode);
                    }
                }

                if (useBiometrics) {
                    try {
                        secretKeyEnc = await encryptData(Buffer.from(props.mnemonics));
                    } catch (error) {
                        const permissionsRes = await checkBiometricsPermissions(passcodeState, error);
                        if (permissionsRes === 'cancelled') {
                            props.onBack?.();
                            return;
                        }
                        if (permissionsRes === 'use-passcode') {
                            await tryPasscode();
                        } else if (permissionsRes === 'biometrics-permission-check') {
                            const authWithPasscode = await new Promise<boolean>(resolve => {
                                Alert.alert(
                                    t('security.auth.biometricsPermissionCheck.title'),
                                    t('security.auth.biometricsPermissionCheck.message'),
                                    [
                                        {
                                            text: passcodeState === PasscodeState.Set
                                                ? t('security.auth.biometricsPermissionCheck.authenticate')
                                                : t('common.cancel'),
                                            onPress: () => resolve(true)
                                        },
                                        {
                                            text: t('security.auth.biometricsPermissionCheck.openSettings'),
                                            onPress: () => {
                                                props.onBack?.();
                                                openSettings();
                                                resolve(false);
                                            }
                                        }
                                    ]
                                );
                            });
                            if (!authWithPasscode) {
                                return;
                            }
                            if (passcodeState !== PasscodeState.Set) {
                                props.onBack?.();
                                return;
                            }
                            await tryPasscode();
                        } else if (permissionsRes === 'biometrics-setup-again') {
                            const authWithPasscode = await new Promise<boolean>(resolve => {
                                Alert.alert(
                                    t('security.auth.biometricsSetupAgain.title'),
                                    t('security.auth.biometricsSetupAgain.message'),
                                    [
                                        {
                                            text: t('security.auth.biometricsSetupAgain.authenticate'),
                                            onPress: () => resolve(true)
                                        },
                                        {
                                            text: t('security.auth.biometricsSetupAgain.setup'),
                                            onPress: () => {
                                                navigation.navigate('BiometricsSetup');
                                                resolve(false);
                                            }
                                        }
                                    ]
                                );
                            });

                            if (!authWithPasscode) {
                                return;
                            }
                            await tryPasscode();
                        } else if (permissionsRes === 'biometrics-cooldown') {
                            await new Promise<void>(resolve => {
                                Alert.alert(
                                    t('security.auth.biometricsCooldown.title'),
                                    t('security.auth.biometricsCooldown.message'),
                                    [
                                        {
                                            text: t('common.ok'),
                                            onPress: () => {
                                                props.onBack?.();
                                                resolve();
                                            }
                                        },
                                    ]
                                );
                            });
                            return;
                        } else if (permissionsRes === 'corrupted') {
                            const appState = getAppState();
                            await new Promise<void>(resolve => {
                                Alert.alert(
                                    t('security.auth.biometricsCorrupted.title'),
                                    withWipeWarning(appState.addresses.length > 1
                                        ? t('security.auth.biometricsCorrupted.messageLogout')
                                        : t('security.auth.biometricsCorrupted.message')),
                                    [
                                        {
                                            text: t('common.cancel'),
                                            style: 'cancel',
                                            onPress: () => {
                                                props.onBack?.();
                                                resolve();
                                            }
                                        },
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
                            return;
                        }
                    }
                } else if (passcodeState === PasscodeState.Set) {
                    await tryPasscode();
                }

                if (!secretKeyEnc) {
                    throw new Error('Invalid app key');
                }

                // Resolve key
                const key = await mnemonicToWalletKey(props.mnemonics.split(' '));

                // Resolve utility key
                const utilityKey = await deriveUtilityKey(props.mnemonics.split(' '));

                if (loadKeyStorageRef() !== ref) {
                    throw Error('Wallet changed during import');
                }
                saveVersions(key.publicKey, utilityKey, secretKeyEnc);
                onComplete();
            } catch (error) {
                if (error === AuthRejectReason.Canceled || error === AuthRejectReason.IdentityMismatch) {
                    props.onBack?.();
                    return;
                }
                Alert.alert(t('errors.secureStorageError.title'), t('errors.secureStorageError.message'));
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const onConfirmed = useCallback(async (passcode: string) => {
        setLoading(true);
        try {

            // Encrypted token
            let secretKeyEnc: Buffer;

            // Resolve key
            const key = await mnemonicToWalletKey(props.mnemonics.split(' '));

            // Resolve utility key
            const utilityKey = await deriveUtilityKey(props.mnemonics.split(' '));

            if (getAppState().addresses.length > 0) {
                // A missing PIN marker must never cause us to replace an existing wallet key.
                if (getPasscodeState() !== PasscodeState.Set) {
                    throw Error('Existing wallet requires authentication');
                }
                const ref = loadKeyStorageRef();
                secretKeyEnc = await encryptData(Buffer.from(props.mnemonics), passcode);
                if (loadKeyStorageRef() !== ref) {
                    throw Error('Wallet changed during import');
                }
            } else {
                secretKeyEnc = await generateNewKeyAndEncryptWithPasscode(
                    Buffer.from(props.mnemonics), passcode, setPascodeState
                );
            }

            saveVersions(key.publicKey, utilityKey, secretKeyEnc);
            setBounceable(false);

            const deviceEncryption = await getDeviceEncryption();

            let disableEncryption =
                (deviceEncryption === 'none')
                || (deviceEncryption === 'device-biometrics')
                || (deviceEncryption === 'device-passcode')
                || (Platform.OS === 'android' && Platform.Version < 30);


            // Skip biometrics setup if encryption is disabled
            if (disableEncryption) {
                if (isImport) {
                    let state = getAppState();
                    if (!state) {
                        throw Error('Invalid state');
                    }
                }

                navigation.navigateAndReplaceAll('Home', { ledger });
                return;
            }

            setState({ passcode, deviceEncryption });
        } catch {
            Alert.alert(t('errors.secureStorageError.title'), t('errors.secureStorageError.message'));
        } finally {
            setLoading(false);
        }
    }, [saveVersions, setBounceable, setPascodeState, isImport, ledger, navigation, props.mnemonics]);

    const resetConfirmedAddressState = useCallback(() => {
        if (!state) {
            return;
        }

        try {
            const appState = getAppState();
            const account = getCurrentAddress();

            const newAddresses = appState.addresses.filter((a) => !a.address.equals(account.address));

            if (newAddresses.length > 0) {
                setAppState({
                    addresses: newAddresses,
                    selected: newAddresses.length - 1,
                }, isTestnet);
            } else {
                setAppState({ addresses: [], selected: -1 }, isTestnet);
            }
        } catch {
            // Ignore
        }

    }, [state, setAppState]);

    return (
        <View style={{ flexGrow: 1, width: '100%', paddingTop: 32 }}>
            {(loading || props.additionalWallet) ? (
                <Animated.View
                    style={{ flex: 1, flexDirection: 'row' }}
                    entering={FadeIn}
                    exiting={FadeOut}
                >
                    <LoadingIndicator style={StyleSheet.absoluteFill} simple />
                    <ScreenHeader
                        style={{ paddingHorizontal: 16 }}
                        onBackPressed={props.onBack}
                    />
                </Animated.View>
            ) : (
                !state ? (
                    <Animated.View
                        style={[
                            { flex: 1 },
                            Platform.select({ android: { paddingTop: 0, paddingBottom: 16 }, ios: { paddingBottom: undefined } })
                        ]}
                    >
                        <PasscodeSetup
                            style={isImport ? { backgroundColor: theme.backgroundPrimary } : undefined}
                            onReady={onConfirmed}
                            onBack={() => {
                                if (props.onBack) {
                                    resetConfirmedAddressState();
                                    props.onBack();
                                } else {
                                    navigation.goBack();
                                }
                            }}
                            description={t('secure.passcodeSetupDescription')}
                            screenHeaderStyle={isImport ? { paddingHorizontal: 16 } : undefined}
                        />
                    </Animated.View>
                ) : (
                    <Animated.View
                        style={{ justifyContent: 'center', flexGrow: 1 }}
                        key={'content'}
                        entering={FadeIn}
                    >
                        <WalletSecureComponent
                            deviceEncryption={state.deviceEncryption}
                            passcode={state.passcode}
                            import={isImport}
                            callback={(res: boolean) => {
                                if (res) {
                                    onComplete();
                                } else {
                                    resetConfirmedAddressState();
                                    setState(undefined);
                                }
                            }}
                            onLater={onComplete}
                        />
                    </Animated.View>
                )
            )}
        </View>
    );
});