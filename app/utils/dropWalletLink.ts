import Url from 'url-parse';
import { CachedLinking } from "./CachedLinking";
import { SupportedDomains } from "./SupportedDomains";

// Avoid resolveUrl during logout. Resolving a pending URL can write to storage.
function isInvitation(link: string) {
    try {
        const url = new Url(link, true);
        const web = ['https:', 'http:'].includes(url.protocol) && SupportedDomains.includes(url.host);
        const native = ['tonhub:', 'tonhub-test:'].includes(url.protocol) && url.host === 'holders';
        return (web || native) && !url.query.path && /^\/holders\/i\/[^/]+$/.test(url.pathname)
            && !url.pathname.toLowerCase().includes('/ton-connect');
    } catch {
        return false;
    }
}

export function dropWalletLink() {
    const link = CachedLinking.getLastLink();
    if (link && !isInvitation(link)) {
        CachedLinking.clear();
    }
}
