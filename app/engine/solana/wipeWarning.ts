import { t } from '../../i18n/t';
import { storage } from '../../storage/storage';
import { PaymentJournal } from './paymentJournal';

function mayHavePending() {
    try {
        return PaymentJournal.pendingForWipe(storage).length > 0;
    } catch {
        // An unreadable journal cannot prove that nothing is pending, but must not block recovery.
        return true;
    }
}

// For dialogs that erase everything. Local and synchronous, so recovery is never delayed.
export function withWipeWarning(message: string) {
    return mayHavePending() ? message + '\n\n' + t('solana.wipeWarning') : message;
}
