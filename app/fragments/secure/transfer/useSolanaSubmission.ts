import { UncertainPayment } from '../../../engine/solana/paymentJournal';
import { openSolanaPayment } from '../../../utils/solana/openSolanaPayment';
import { useRoute } from '@react-navigation/native';
import { useLayoutEffect, useState } from 'react';
import { Alert } from 'react-native';
import { t } from '../../../i18n/t';
import { warn } from '../../../utils/log';
import { useTypedNavigation } from '../../../utils/useTypedNavigation';
import { leaveWhenFocused, SolanaSubmission } from './transferCompletion';

type Reply = (ok: boolean, signature: string | null, uncertain?: boolean) => void;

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

    const current = () => submission.isCurrent(navigation, route);

    function leave(action: () => void) {
        if (current()) {
            leaveWhenFocused(navigation, () => {
                if (current()) action();
            });
        }
    }

    return async <T extends { id: string }>(send: (isCurrent: () => boolean) => Promise<T>, register: (result: T) => void, toRoot = false) => {
        if (!current()) return;
        let result: T | undefined;
        try {
            result = await submission.submit(() => send(current));
        } catch (error) {
            if (!current()) return;
            if (error instanceof UncertainPayment) {
                const done = () => leave(toRoot ? navigation.popToTop : navigation.goBack);
                leave(() => Alert.alert(t('solana.checkingPayment'), t('solana.checkingHint'), [
                    { text: t('common.done'), onPress: done },
                    { text: t('solana.viewPayment'), onPress: () => {
                        done();
                        openSolanaPayment(error.payment.signature, error.testnet);
                    } }
                ]));
                return;
            }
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
