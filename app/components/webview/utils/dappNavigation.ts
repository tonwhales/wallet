// Keep in sync with DAppClientNavigateScreenT in holders-dapp.
// Never forward arbitrary route params into the native navigation stack.
const screens = new Set([
    'Security', 'Currency', 'Theme', 'Language', 'Logout', 'DeleteAccount',
    'DeveloperTools', 'AssetsWithdrawal', 'SettingsModal', 'SelectHoldersMainAccount', 'HoldersAIChat'
]);

export function dappNavigation(enabled: boolean | undefined, source: string | undefined, url: string, args: unknown) {
    if (enabled !== true || !source || !url || !args || typeof args !== 'object') {
        return null;
    }
    try {
        const page = new URL(url);
        const initial = new URL(source);
        if (initial.protocol !== 'https:' || page.protocol !== 'https:' || page.origin !== initial.origin) {
            return null;
        }
    } catch {
        return null;
    }
    const { routeName, params } = args as { routeName?: unknown, params?: { userId?: unknown } };
    if (typeof routeName !== 'string' || !screens.has(routeName)) {
        return null;
    }
    const userId = params?.userId;
    return {
        routeName,
        params: routeName === 'HoldersAIChat' && typeof userId === 'string' ? { userId } : undefined
    };
}
