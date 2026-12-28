import { NavigationContainerRefWithCurrent } from "@react-navigation/native";
import { useEffect, useRef } from "react";
import { AppState, Platform } from "react-native";
import { useLockAppWithAuthState } from "../engine/hooks/settings";
import { getLastAuthTimestamp } from "./secure/AuthWalletKeys";
import { useAppBlur } from "./AppBlurContext";
import { getLockAppWithAuthState } from "../engine/state/lockAppWithAuthState";
import { useCurrentAddress } from "../engine/hooks";

const appLockTimeout = 1000 * 60 * 10; // 10 minutes

export function isAuthTimedOut() {
    const lastAuthAt = getLastAuthTimestamp() ?? 0;
    return lastAuthAt + appLockTimeout < Date.now();
}

export function shouldLockApp() {
    const lockAppWithAuth = getLockAppWithAuthState();
    const timedOut = isAuthTimedOut();
    return lockAppWithAuth && timedOut;
}

export const SessionWatcher = (({ navRef }: { navRef: NavigationContainerRefWithCurrent<any> }) => {
    const [locked] = useLockAppWithAuthState();
    const backgrounded = useRef(false);
    const { setBlur } = useAppBlur();
    const { tonAddress } = useCurrentAddress();

    useEffect(() => {
        if (!locked) {
            setBlur(false);
            return;
        }

        const checkAndNavigate = () => {
            const shouldLock = shouldLockApp();
            const alreadyLocked = navRef.isReady() && navRef.getRootState().routes.some(
                route => route.name === 'AppAuth' || route.name === 'AppStartAuth'
            );
            if (shouldLock && !!tonAddress && !alreadyLocked) {
                navRef.navigate('AppAuth');
            } else {
                setBlur(false);
            }
        }

        const subscription = AppState.addEventListener('change', (newState) => {

            // On iOS, inactive can mean a biometric prompt or the middle of a
            // background -> inactive -> active transition. Only active consumes the lock check.
            if (newState === 'background') {
                backgrounded.current = true;
                setBlur(true);
            } else if (newState === 'inactive' && Platform.OS === 'ios') {
                setBlur(true);
            } else if (newState === 'active') {
                if (backgrounded.current) {
                    backgrounded.current = false;
                    checkAndNavigate();
                } else {
                    setBlur(false);
                }
            }
        });

        return () => {
            subscription.remove();
        };
    }, [locked, tonAddress]);
    return null;
});