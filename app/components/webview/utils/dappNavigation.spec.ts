import { dappNavigation } from './dappNavigation';

const source = 'https://app.example/start';
const page = 'https://app.example/settings';
const args = { routeName: 'SettingsModal', params: { screen: 'Transfer', params: { amount: 1 } } };

it('allows a same-origin settings page without forwarding nested navigation', () => {
    expect(dappNavigation(true, source, page, args)).toStrictEqual({ routeName: 'SettingsModal', params: undefined });
});

it('passes only the optional string userId to chat', () => {
    const routeName = 'HoldersAIChat';
    expect(dappNavigation(true, source, page, { routeName, params: { ...args.params, userId: 'qa' } }))
        .toStrictEqual({ routeName, params: { userId: 'qa' } });
    expect(dappNavigation(true, source, page, { routeName, params: { userId: {} } })?.params).toBeUndefined();
});

it('requires an enabled client with an HTTPS source', () => {
    expect(dappNavigation(false, source, page, args)).toBeNull();
    expect(dappNavigation(true, undefined, page, args)).toBeNull();
    expect(dappNavigation(true, 'http://app.example', 'http://app.example', args)).toBeNull();
});

it.each(['', 'invalid', 'https://app.example.other', 'https://app.example:8443', 'http://app.example'])(
    'rejects a mismatched or missing page URL %s', url => {
        expect(dappNavigation(true, source, url, args)).toBeNull();
    }
);

it.each(['Transfer', 'TonConnectSign', 'AppAuth', 'toString', null, { name: 'Theme' }])(
    'rejects unsupported routes %p', routeName => {
        expect(dappNavigation(true, source, page, { routeName })).toBeNull();
    }
);
