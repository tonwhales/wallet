import React, { useCallback, useEffect, useState } from "react"
import { fragment } from "../fragment";
import { useTypedNavigation } from "../utils/useTypedNavigation";
import { resolveOnboarding } from "./resolveOnboarding";
import { t } from "../i18n/t";
import { withWipeWarning } from "../engine/solana/wipeWarning";
import { useNetwork, useTheme } from "../engine/hooks";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PasscodeInput } from "../components/passcode/PasscodeInput";
import { useActionSheet } from "@expo/react-native-action-sheet";
import { getCurrentAddress } from "../storage/appState";
import { SecureAuthenticationCancelledError, SecureBiometricKeyInvalidatedError, loadWalletKeys } from "../storage/walletKeys";
import { BiometricsState, getPasscodeLength } from "../storage/secureStorage";
import { useBiometricsState, useSetBiometricsState } from "../engine/hooks/appstate";
import { markBiometricsReenablePending, offerBiometricsReenable } from "../utils/biometricsReenable";
import { Alert, AppState, NativeEventSubscription, Platform, View } from "react-native";
import { useLogoutAndReset } from "../engine/hooks/accounts/useLogoutAndReset";
import { UNSTABLE_usePreventRemove as usePreventRemove, useRoute } from "@react-navigation/native";
import { updateLastAuthTimestamp } from "../components/secure/AuthWalletKeys";
import { useAppBlur } from "../components/AppBlurContext";
import { CachedLinking } from "../utils/CachedLinking";
import { loadCurrentWalletKeysWithDelay } from "../utils/walletAuth";

export const AppAuthFragment = fragment(() => {
    const navigation = useTypedNavigation();
    const theme = useTheme();
    const network = useNetwork();
    const safeAreaInsets = useSafeAreaInsets();
    const { showActionSheetWithOptions } = useActionSheet();
    const biometricsState = useBiometricsState();
    const setBiometricsState = useSetBiometricsState();
    const useBiometrics = (biometricsState === BiometricsState.InUse);
    const logOutAndReset = useLogoutAndReset();
    const route = useRoute();
    const isAppStart = route.name !== 'AppAuth';
    const { blur, setBlur, setAuthInProgress } = useAppBlur();

    const [attempts, setAttempts] = useState(0);

    // A covered screen can also dispatch Back. Guard the route itself, including native
    // dismissals, and replay only an action requested by this screen during a valid exit.
    const leaving = React.useRef(false);
    usePreventRemove(true, ({ data }) => {
        if (leaving.current) {
            leaving.current = false;
            navigation.base.dispatch(data.action);
        }
    });

    const exitLock = useCallback((leave: () => void) => {
        if (!navigation.base.isFocused() || leaving.current) {
            return false;
        }
        leaving.current = true;
        try {
            leave();
            // Another route may have prevented a reset. Keep the lock and pending link intact.
            return !navigation.base.getState().routes.some((item: { key: string }) => item.key === route.key);
        } finally {
            leaving.current = false;
        }
    }, [navigation, route.key]);

    // A partial reset is only rehydrated on the next render. Preserve the initialized
    // stack so exitLock can confirm immediately that no listener cancelled the reset.
    const resetTo = useCallback((name: string) => {
        navigation.base.reset({ ...navigation.base.getState(), index: 0, routes: [{ name }] });
    }, [navigation]);

    // A delayed navigation request can push a screen without removing the lock.
    // Return to this exact route while it is still mounted in the stack.
    React.useLayoutEffect(() => navigation.base.addListener('blur', () => {
        const state = navigation.base.getState();
        if (state.routes.some((item: { key: string }) => item.key === route.key)) {
            navigation.base.navigate({ key: route.key });
        }
    }), [navigation, route.key]);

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
                    if (exitLock(() => resetTo('Welcome'))) {
                        logOutAndReset(true);
                    } else {
                        Alert.alert(t('common.somethingWentWrong'));
                    }
                    break;
                case cancelButtonIndex:
                // Canceled
                default:
                    break;
            }
        });
    }, [logOutAndReset, resetTo, exitLock, showActionSheetWithOptions]);

    const onConfirmed = useCallback(() => {
        const left = exitLock(() => {
            if (isAppStart) {
                resetTo(resolveOnboarding(network.isTestnet, false));
            } else {
                navigation.goBack();
            }
        });
        if (!left) return false;
        updateLastAuthTimestamp();
        setBlur(false);
        CachedLinking.openLastLink();
        return true;
    }, [exitLock, isAppStart, navigation, network.isTestnet, resetTo, setBlur]);

    useEffect(() => {
        if (isAppStart) {
            return;
        }

        const subscription: NativeEventSubscription = AppState.addEventListener('change', (newState) => {
            if (newState === 'active') {
                setBlur(false);
            }
        });

        const unsubscribeTransition = navigation.base.addListener('transitionEnd', (e: any) => {
            // hide blur on screen enter animation end
            if (!e.data.closing) {
                const current = AppState.currentState;

                if (current === 'active') {
                    setBlur(false);
                }
            }
        });

        return () => {
            unsubscribeTransition();
            subscription.remove();
        };
    }, []);

    const authenticateWithBiometrics = useCallback(async () => {
        if (!useBiometrics || !navigation.base.isFocused()) {
            return;
        }
        try {
            setAuthInProgress(true);
            const acc = getCurrentAddress();
            await loadWalletKeys(acc.secretKeyEnc);
            onConfirmed();
        } catch (e) {
            if (e instanceof SecureBiometricKeyInvalidatedError) {
                markBiometricsReenablePending();
                setBiometricsState(BiometricsState.NotSet);
            } else if (e instanceof SecureAuthenticationCancelledError) {
                Alert.alert(
                    t('security.auth.canceled.title'),
                    t('security.auth.canceled.message'),
                    [{ text: t('common.ok') }]
                );
            }
        } finally {
            setAuthInProgress(false);
        }
    }, [useBiometrics, navigation, onConfirmed, setAuthInProgress, setBiometricsState]);

    const shouldShowLogoutAndReset = attempts > 4;

    return (
        <View
            style={{
                position: 'absolute', left: 0, right: 0, bottom: 0, top: 0,
                backgroundColor: Platform.select({
                    ios: isAppStart ? theme.backgroundPrimary : theme.elevation,
                    android: theme.backgroundPrimary
                }),
                flexGrow: 1,
                justifyContent: 'center',
                alignItems: 'center',
                paddingTop: 0,
                paddingBottom: safeAreaInsets.bottom === 0 ? 120 : safeAreaInsets.bottom,
            }}
        >
            {(blur && !isAppStart) ? (
                null
            ) : (
                <PasscodeInput
                    style={{ marginTop: 49 }}
                    title={t('security.passcodeSettings.enterCurrent')}
                    description={t('appAuth.description')}
                    onEntered={async (pass) => {
                        if (!pass) {
                            return;
                        }
                        setAuthInProgress(true);
                        try {
                            await loadCurrentWalletKeysWithDelay(pass);
                            if (onConfirmed()) {
                                void offerBiometricsReenable(pass, setBiometricsState);
                            }
                        } catch (e) {
                            setAttempts(previous => previous + 1);
                            throw Error('Failed to load keys');
                        } finally {
                            setAuthInProgress(false);
                        }
                    }}
                    onMount={useBiometrics ? authenticateWithBiometrics : undefined}
                    onLogoutAndReset={
                        shouldShowLogoutAndReset
                            ? fullResetActionSheet
                            : undefined
                    }
                    passcodeLength={getPasscodeLength()}
                    onRetryBiometrics={useBiometrics ? authenticateWithBiometrics : undefined}
                    withLoader
                />
            )}
        </View>
    );
});