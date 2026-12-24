function parseEndpoint(value: string) {
    try {
        const url = new URL(value);
        if ((url.protocol === 'https:' || url.protocol === 'http:') && !url.username && !url.password) {
            return url;
        }
    } catch {
        // Ignore invalid endpoints and malformed stored entries.
    }
    return null;
}

/** A page must be on the connected origin and within the app's registered path. */
export function matchConnectedApp<T extends { url: string }>(apps: T[], endpoint: string): T | null {
    const page = parseEndpoint(endpoint);
    if (!page) {
        return null;
    }
    let best: T | null = null;
    let length = -1;
    for (const app of apps) {
        const registered = parseEndpoint(app.url);
        if (!registered || registered.origin !== page.origin) {
            continue;
        }
        const path = registered.pathname.replace(/\/$/, '');
        if (page.pathname !== path && !page.pathname.startsWith(path + '/')) {
            continue;
        }
        if (registered.search && registered.search !== page.search) {
            continue;
        }
        if (registered.hash && registered.hash !== page.hash) {
            continue;
        }
        if (path.length > length) {
            length = path.length;
            best = app;
        }
    }
    return best;
}
