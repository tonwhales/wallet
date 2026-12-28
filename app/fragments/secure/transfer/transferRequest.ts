import { getCurrentAddressNullable } from '../../../storage/appState';
import type { remoteTransfer, TransferStatus } from '../../../engine/tonconnect/transferHistory';
import { Address, Cell } from '@ton/core';
import { RequestOwner } from '../../../engine/tonconnect/requestOwner';
import { TypedNavigation } from '../../../utils/useTypedNavigation';

// A request of an app behind a transfer. Transfers the user starts in the wallet have none
export type TransferRequest = {
    owner: RequestOwner,
    // The client session, empty for a page in the app
    from: string,
    id: string,
    appUrl: string,
    // Legacy WebView bridges have no TonConnect connection
    injectedPage?: true,
    isCurrentDocument?: () => boolean
}

// `unknown`: the transaction was handed to the network, but whether it was accepted is not known
export type TransferCallback = (ok: boolean, result: Cell | null, unknown?: boolean) => void;

export function transferRequestKey(request?: TransferRequest) {
    return request
        ? JSON.stringify([request.owner.account, request.owner.sessionPublicKey, request.from, request.appUrl, request.id])
        : 'transfer';
}

export function isOwnerSelected(request: TransferRequest) {
    const current = getCurrentAddressNullable();
    return !!current && !request.from && !!request.isCurrentDocument && Address.parse(request.owner.account).equals(current.address);
}

// Going back closes the top screen, which may be the lock or one opened by a link
export function leaveWhenFocused(navigation: TypedNavigation) {
    if (navigation.base.isFocused()) {
        navigation.goBack();
        return;
    }
    onNextFocus(navigation, navigation.goBack);
}

// AppAuth blocks stack changes until unlock. Retry only when this transfer
// regains focus so we never dismiss a link opened during authentication.
export function leaveAfterSend(navigation: TypedNavigation, leave: () => void) {
    if (navigation.base.getState().routes.some((route: { name: string }) => route.name === 'AppAuth')) {
        onNextFocus(navigation, leave);
    } else {
        leave();
    }
}

function onNextFocus(navigation: TypedNavigation, leave: () => void) {
    const unsubscribe = navigation.base.addListener('focus', () => {
        unsubscribe();
        leave();
    });
}

type State = 'open' | 'approving' | 'sending' | 'answered';

/**
 * Lets one request be sent once, by its owner, while its screen is open, and answers it once.
 */
export class TransferRequestGuard {
    private state: State = 'open';
    private claimed = false;
    closed = false;

    constructor(private readonly options: {
        history?: ReturnType<typeof remoteTransfer>,
        isCurrentDocument?: () => boolean,
        isOwner: () => boolean,
        answer: TransferCallback,
        // Takes the request out of the pending list
        remove: () => void,
        // Closes the screen of a request that can no longer be sent
        leave: (refused: boolean, unavailable?: boolean) => void
    }) { }

    /** Before anything else on confirmation. */
    start(): boolean {
        if (this.closed || this.state === 'approving' || this.state === 'sending') {
            return false;
        }
        if (this.state === 'answered') {
            this.options.leave(false);
            return false;
        }
        this.state = 'approving';
        return this.canSend();
    }

    /** The confirmation ended without sending: the user may try again. */
    stop() {
        if (this.state === 'approving') {
            this.state = 'open';
        }
    }

    /** After every wait, before signing and before sending. */
    canSend(identityMatches = true): boolean {
        if (this.closed || this.state !== 'approving') {
            return false;
        }
        if (this.options.isCurrentDocument && !this.options.isCurrentDocument()) {
            this.answer(false, null);
            this.options.leave(false);
            return false;
        }
        if (!this.claimed && this.options.history && !this.checkHistory(this.options.history.status())) {
            return false;
        }
        if (!identityMatches || !this.options.isOwner()) {
            this.answer(false, null);
            this.options.leave(true);
            return false;
        }
        return true;
    }

    private checkHistory(status: TransferStatus) {
        if (status === 'new') {
            return true;
        }
        this.state = 'answered';
        this.options.remove();
        if (status === 'unavailable') {
            this.options.answer(false, null, false);
        }
        this.options.leave(false, status === 'unavailable');
        return false;
    }

    /** Right before the first attempt to send: from here on "rejected" may be false. */
    dispatch() {
        if (!this.canSend()) {
            return false;
        }
        // Persist before handing the signed message to the network. A second
        // route or a delivery after restart must not dispatch the same request.
        if (this.options.history && !this.claimed) {
            if (!this.checkHistory(this.options.history.claim())) {
                return false;
            }
            this.claimed = true;
        }
        this.state = 'sending';
        this.options.remove();
        return true;
    }

    /** The transaction was certainly not accepted. */
    notAccepted() {
        this.state = 'open';
        if (this.closed) {
            this.answer(false, null);
        }
    }

    answer(ok: boolean, result: Cell | null) {
        if (this.state === 'answered') {
            return;
        }
        const unknown = !ok && this.state === 'sending';
        this.state = 'answered';
        this.options.remove();
        if (!this.claimed && this.options.history?.claim() === 'handled') {
            return;
        }
        this.options.answer(ok, result, unknown);
    }

    /** The screen is gone. A transaction on its way is answered when it is known what became of it. */
    close() {
        this.closed = true;
        if (this.state !== 'sending') {
            this.answer(false, null);
        }
    }
}
