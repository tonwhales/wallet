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

    get sent() {
        return this.state === 'sent';
    }

    async submit<T>(send: () => Promise<T>): Promise<T | undefined> {
        if (this.state !== 'ready') {
            return;
        }
        this.state = 'sending';
        try {
            const result = await send();
            this.state = 'sent';
            return result;
        } catch (error) {
            this.state = 'ready';
            throw error;
        }
    }
}
