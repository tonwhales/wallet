import { matchConnectedApp } from './matchConnectedApp';

const app = { url: 'https://app.example/app/' };
const root = { url: 'https://app.example' };

it('matches normalized origins and a full path segment', () => {
    expect(matchConnectedApp([app], 'https://APP.example:443/app?lang=en')).toBe(app);
    expect(matchConnectedApp([root, app], 'https://app.example/app/start')).toBe(app);
    expect(matchConnectedApp([app, root], 'https://app.example/settings')).toBe(root);
});

it.each(['https://other.example/app', 'http://app.example/app', 'https://app.example:8080/app',
    'https://app.example/apple', 'invalid', 'about:blank'])('requires the connected origin and scope for %s', url => {
    expect(matchConnectedApp([app], url)).toBeNull();
});

it('preserves explicit query and fragment restrictions and ignores malformed entries', () => {
    const scoped = { url: 'https://app.example/app?lang=en#tab' };
    expect(matchConnectedApp([scoped], app.url)).toBeNull();
    expect(matchConnectedApp([{url: ''}, scoped], scoped.url)).toBe(scoped);
});
