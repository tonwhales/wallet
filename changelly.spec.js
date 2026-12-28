// Run with jest --runInBand --transform='{}' changelly.spec.js
const ts = require('typescript');
const { readFileSync } = require('node:fs');
const { compileFunction } = require('node:vm');
const { act, createElement: h, useLayoutEffect } = require('react');
const { createRoot } = require('react-dom/client');
// React Query disables polling in server environments.
global.window = { HTMLIFrameElement: class {} };
global.IS_REACT_ACT_ENVIRONMENT = true;
const query = require('@tanstack/react-query');

// Compile only local sources. Unlisted dependencies cannot reach native code or the network.
function load(file, imports = {}) {
    const source = readFileSync(`${__dirname}/app/${file}`, 'utf8');
    const { outputText } = ts.transpileModule(source, { fileName: file, compilerOptions: {
        module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2021, jsx: ts.JsxEmit.ReactJSX,
    } });
    const exports = {};
    compileFunction(outputText, ['exports', 'require'])(exports, name => {
        if (name === 'react' || name === 'react/jsx-runtime') return require(name);
        if (name.endsWith('.svg')) return { default: () => null };
        if (!(name in imports)) throw Error(`Unexpected dependency: ${name}`);
        return imports[name];
    });
    return exports;
}

const ru = load('i18n/i18n_ru.ts').default;
const details = jest.fn();
const visible = new Set();
function Label(props) {
    useLayoutEffect(() => {
        visible.add(props);
        return () => visible.delete(props);
    }, [props]);
    return null;
}
const labels = () => [...visible].map(p => p.title || p.children);
const children = p => p.children;
const empty = () => ({});
const identity = x => x;
const order = status => ({ id: 'fixture', fromCurrency: 'ton', toCurrency: 'sol', status });
let route, root, client;
const imports = {
    '@ton/core': {},
    '@tanstack/react-query': query,
    'react-native': { View: children, ScrollView: children, Pressable: children,
        KeyboardAvoidingView: children, Text: Label, Platform: { select: empty } },
    'react-native-safe-area-context': { useSafeAreaInsets: empty },
    'expo-status-bar': { StatusBar: () => null },
    '../../fragment': { fragment: identity },
    '../../i18n/t': { t: key => key.split('.').reduce((s, k) => s[k], ru) },
    '../../utils/useParams': { useParams: () => route },
    '../../utils/useTypedNavigation': { useTypedNavigation: empty },
    '../../utils/holders/humanize': { humanizeNumber: identity, humanizeNumberAdaptive: identity, addSpaceSeparators: identity },
    '../../utils/ton/address': { isTonAddress: () => false },
    '../../utils/shortAddress': { shortAddress: () => '' },
    '../../utils/solana/address': {}, '../../utils/withDecimals': {},
    '../../secure/KnownWallets': { useKnownWallets: empty },
    '../../engine/hooks': { useTheme: empty, useAppState: empty, useNetwork: empty, useSupport: empty,
        useWalletsSettings: () => [], useBounceableWalletFormat: () => [], useCurrentAddress: empty, useSolanaToken: empty },
    '../../engine/hooks/theme/useTheme': { useTheme: empty },
    '../../engine/hooks/changelly/useChangellyEvents': { useChangellyEvents: empty },
    '../../engine/hooks/changelly/useResolveChangellyTransaction': { useResolveChangellyTransaction: empty },
    '../../engine/hooks/jettons/useSpecialJetton': { useSpecialJetton: empty },
    '../../engine/api/changelly/fetchChangellyTransactionDetails': { fetchChangellyTransactionDetails: details },
    '../../engine/utils/orders': load('engine/utils/orders.ts'),
    '../../engine/utils/chain': { KNOWN_TICKERS: {}, getChainShortNameByChain: identity, getKnownCurrencyFromName: () => null },
    '../../components/styles': { Typography: {} }, '../styles': { Typography: {} },
    '../../components/ScreenHeader': { ScreenHeader: () => null },
    '../../components/RoundButton': { RoundButton: Label },
    '../../components/orders/OrderInfoRich': { OrderInfoRich: Label },
    '../../components/orders/OrderInfoLine': { OrderInfoLine: () => null },
    '../../components/orders/OrderStatus': { OrderStatus: () => null },
    '../../components/orders/OrderCloseModal': { OrderCloseModal: () => h(Label, { title: 'modal' }) },
    '../avatar/PendingIcon': { PendingIcon: () => null }, './OrderCountdown': { OrderCountdown: () => null },
};
const { ChangellyOrderFragment } = load('fragments/integrations/ChangellyOrderFragment.tsx', imports);
const { OrderItemView } = load('components/orders/OrderItemView.tsx', imports);
const tick = ms => act(async () => { await jest.advanceTimersByTimeAsync(ms); });
const render = element => act(async () => { root.render(h(query.QueryClientProvider, { client }, element)); });

beforeEach(() => {
    jest.useFakeTimers();
    route = { changellyTransaction: order('hold'), isAfterCreation: true };
    details.mockReset().mockResolvedValue(order('hold'));
    client = new query.QueryClient({ defaultOptions: { queries: { retry: false } } });
    // Native leaves render null, so React only needs an event target for the root.
    const target = { addEventListener() {} };
    root = createRoot({ ...target, nodeType: 1, tagName: 'DIV', ownerDocument: target });
});
afterEach(() => {
    act(() => root.unmount());
    client.clear();
    jest.useRealTimers();
});

function expectHeld() {
    expect(labels()).toEqual(expect.arrayContaining(['На проверке', ru.order.reviewDescription]));
    for (const label of [ru.common.send, ru.order.closeOrder, ru.order.continue, ru.order.address, ru.order.amount, 'modal']) {
        expect(labels()).not.toContain(label);
    }
}

test.each([['finished', 'success'], ['failed', 'failure']])('hold to %s', async (status, key) => {
    route.isAfterCreation = status === 'finished';
    await render(h(ChangellyOrderFragment));
    await tick(4999);
    expectHeld();
    expect(details).toHaveBeenCalledTimes(1);
    details.mockResolvedValue(order(status));
    await tick(2);
    expect(labels()).toContain(ru.order.info.title[key]);
    expect(labels()).not.toContain(ru.order.underReview);
    await tick(20000);
    expect(details).toHaveBeenCalledTimes(2);
    await render(h(OrderItemView, { order: order('hold') }));
    expect(labels()).toContain(ru.order.underReview);
    await render(h(OrderItemView, { order: order(status) }));
    expect(labels()).toContain(ru.order.info.status[key]);
});

test('cached hold protects a waiting route', async () => {
    route.changellyTransaction = order('waiting');
    client.setQueryData(['changelly', 'transaction', 'fixture'], order('hold'));
    details.mockImplementation(() => new Promise(() => {}));
    await render(h(ChangellyOrderFragment));
    expectHeld();
    expect(details).toHaveBeenCalledTimes(1);
});

test('unmount stops active hold polling', async () => {
    await render(h(ChangellyOrderFragment));
    await tick(5001);
    expectHeld();
    expect(details).toHaveBeenCalledTimes(2);
    await render(null);
    await tick(20000);
    expect(details).toHaveBeenCalledTimes(2);
});

test('held route with stale waiting cache', async () => {
    client.setQueryData(['changelly', 'transaction', 'fixture'], order('waiting'));
    details.mockImplementation(() => new Promise(() => {}));
    await render(h(ChangellyOrderFragment));
    expectHeld();
});
