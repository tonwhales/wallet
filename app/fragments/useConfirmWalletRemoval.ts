import { useRef, useState } from 'react';
import { Alert } from 'react-native';
import { useActionSheet } from '@expo/react-native-action-sheet';
import { Connection } from '@solana/web3.js';
import { rpcEndpoint } from '../engine/hooks/solana/useSolanaClient';
import { PaymentJournal } from '../engine/solana/paymentJournal';
import { recheckBeforeWipe } from '../engine/solana/recheckBeforeWipe';
import { getAppState } from '../storage/appState';
import { storage } from '../storage/storage';
import { t } from '../i18n/t';
import { openSolanaPayment } from '../utils/solana/openSolanaPayment';
import { useTypedNavigation } from '../utils/useTypedNavigation';

function affectedPayments() {
    return getAppState().addresses.length === 1 ? PaymentJournal.pendingForWipe(storage) : [];
}

export function useConfirmWalletRemoval() {
    const { showActionSheetWithOptions } = useActionSheet();
    const navigation = useTypedNavigation();
    const showing = useRef(false);

    const [checking, setChecking] = useState(false);
    const confirmRemoval = async (mode: 'logout' | 'destroy', proceed: (stillApproved: () => boolean) => void) => {
        if (showing.current || !navigation.base.isFocused()) return;
        const destroy = mode === 'destroy';
        const state = getAppState();
        const original = state.addresses[state.selected];
        if (!original) return;
        const current = () => {
            const next = getAppState();
            const account = next.addresses[next.selected];
            return navigation.base.isFocused() && !!account && account.address.equals(original.address)
                && account.publicKey.equals(original.publicKey);
        };
        showing.current = true;
        try {
            const pending = affectedPayments();
            if (pending.length) {
                setChecking(true);
                try {
                    await recheckBeforeWipe(pending, testnet =>
                        new Connection(rpcEndpoint(testnet), { disableRetryOnRateLimit: true }));
                } finally {
                    setChecking(false);
                }
            }
            if (!current()) {
                showing.current = false;
                return;
            }
            const warned = affectedPayments();
            const viewable = warned.filter(p => p.signature);
            const message = destroy ? t('deleteAccount.confirm.message') : t('confirm.logout.message');
            const options = [t('common.cancel')];
            if (viewable.length) options.push(t('solana.viewPayment'));
            options.push(warned.length ? t('solana.removeAnyway')
                : destroy ? t('deleteAccount.action') : t('deleteAccount.logOutAndDelete'));
            const destructiveButtonIndex = options.length - 1;
            const stillApproved = () => affectedPayments().every(p =>
                warned.some(w => w.journal.key === p.journal.key && w.signature === p.signature));
            let handled = false;
            showActionSheetWithOptions({
                title: destroy ? t('deleteAccount.confirm.title') : t('confirm.logout.title'),
                message: warned.length ? message + '\n\n' + t('solana.wipeWarning') : message,
                options, destructiveButtonIndex, cancelButtonIndex: 0
            }, index => {
                if (handled) return;
                handled = true;
                showing.current = false;
                if (!current() || !index) return;
                if (index === destructiveButtonIndex) {
                    if (stillApproved()) proceed(stillApproved);
                    else Alert.alert(t('solana.checkingPayment'), t('solana.wipeWarning'));
                } else if (index === 1 && viewable.length) {
                    const open = (i: number) => {
                        const item = viewable[i];
                        if (current() && item?.signature) openSolanaPayment(item.signature, item.journal.testnet);
                    };
                    if (viewable.length === 1) open(0);
                    else showActionSheetWithOptions({
                        options: [t('common.cancel'), ...viewable.map(p => p.signature!.slice(0, 12) + '…')],
                        cancelButtonIndex: 0, title: t('solana.viewPayment')
                    }, choice => { if (choice) open(choice - 1); });
                }
            });
        } catch {
            showing.current = false;
            if (current()) Alert.alert(t('common.somethingWentWrong'));
        }
    };
    return { confirmRemoval, checking };
}
