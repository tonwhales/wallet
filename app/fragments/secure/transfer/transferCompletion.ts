import { warn } from '../../../utils/log';
import type { TypedNavigation } from '../../../utils/useTypedNavigation';

// A late response must not pop a lock screen or an unrelated deep link.
export function leaveWhenFocused(navigation: TypedNavigation, leave: () => void = navigation.goBack) {
    if (navigation.base.isFocused()) {
        leave();
        return;
    }
    const unsubscribe = navigation.base.addListener('focus', () => {
        unsubscribe();
        leave();
    });
}

// One instance per confirmation screen. Button loading alone cannot guard
// against a delayed dismissal or a second call before React has rendered.
export class SolanaSubmission {
    private state: 'ready' | 'sending' | 'sent' = 'ready';

    closed = false;

    constructor(private reply?: (ok: boolean, signature: string | null) => void) { }

    private answer(signature: string | null) {
        const callback = this.reply;
        this.reply = undefined;
        try {
            callback?.(signature !== null, signature);
        } catch {
            warn('Failed to deliver Solana transfer result');
        }
    }

    close() {
        this.closed = true;
        // An in-flight request owns its reply until the send settles.
        if (this.state === 'ready') this.answer(null);
    }

    async submit<T extends { id: string }>(send: () => Promise<T>): Promise<T | undefined> {
        if (this.closed || this.state !== 'ready') {
            return;
        }
        this.state = 'sending';
        try {
            const result = await send();
            this.state = 'sent';
            this.answer(result.id);
            return result;
        } catch (error) {
            this.state = 'ready';
            if (this.closed) this.answer(null);
            throw error;
        }
    }
}
