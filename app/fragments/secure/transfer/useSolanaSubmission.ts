import { useRoute } from '@react-navigation/native';
import { useLayoutEffect, useState } from 'react';
import { Alert } from 'react-native';
import { t } from '../../../i18n/t';
import { warn } from '../../../utils/log';
import { useTypedNavigation } from '../../../utils/useTypedNavigation';
import { leaveWhenFocused, SolanaSubmission } from './transferCompletion';

type Reply = (ok: boolean, signature: string | null) => void;

// Local side effects are independent. A failed observer cannot undo a send.
export function afterSolanaSend(effect: () => void) {
    try {
        effect();
    } catch {
        warn('Failed to process a successful Solana transfer');
    }
}

export function useSolanaSubmission(callback?: Reply) {
    const navigation = useTypedNavigation();
    const route = useRoute();
    const [submission] = useState(() => new SolanaSubmission(callback));
    useLayoutEffect(() => () => submission.close(), [submission]);

    // Navigation can replace params before React has committed the new screen.
    function current() {
        return !submission.closed && navigation.base.getState().routes.some(
            (item: { key: string, params?: object }) => item.key === route.key && item.params === route.params
        );
    }

    function leave(action: () => void) {
        if (current()) {
            leaveWhenFocused(navigation, () => {
                if (current()) action();
            });
        }
    }

    return async <T extends { id: string }>(send: () => Promise<T>, register: (result: T) => void, toRoot = false) => {
        if (!current()) return;
        let result: T | undefined;
        try {
            result = await submission.submit(send);
        } catch (error) {
            if (!current()) return;
            Alert.alert(t('transfer.solana.error.title'), (error as Error).message, [
                { text: t('common.ok'), onPress: () => leave(navigation.goBack) }
            ]);
            return;
        }
        if (!result) return;
        afterSolanaSend(() => register(result));
        leave(toRoot ? navigation.popToTop : navigation.goBack);
    };
}
