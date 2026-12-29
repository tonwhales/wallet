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
let wallet;
const useCurrentAddress = () => ({ tonAddressString: wallet });
const queries = load('engine/queries.ts');
let pressRow;
const imports = {
    '../../engine/queries': queries,
    '@ton/core': {},
    '@tanstack/react-query': query,
    'react-native': { View: children, ScrollView: children, Pressable: props => { pressRow = props.onPress; return props.children; },
        KeyboardAvoidingView: children, Text: Label, Platform: { select: empty } },
    'react-native-safe-area-context': { useSafeAreaInsets: empty },
    'expo-status-bar': { StatusBar: () => null },
    '../../fragment': { fragment: identity },
    '../../i18n/t': { t: key => key.split('.').reduce((s, k) => s[k], ru) },
    '../../utils/useParams': { useParams: () => route },
    '../../utils/useTypedNavigation': { useTypedNavigation: () => ({ navigateChangellyOrder: params => { route = params; } }) },
    '../../utils/holders/humanize': { humanizeNumber: identity, humanizeNumberAdaptive: identity, addSpaceSeparators: identity },
    '../../utils/ton/address': { isTonAddress: () => false },
    '../../utils/shortAddress': { shortAddress: () => '' },
    '../../utils/solana/address': {}, '../../utils/withDecimals': {},
    '../../secure/KnownWallets': { useKnownWallets: empty },
    '../../engine/hooks': { useTheme: empty, useAppState: empty, useNetwork: empty, useSupport: empty,
        useWalletsSettings: () => [], useBounceableWalletFormat: () => [], useCurrentAddress, useSolanaToken: empty },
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
const list = jest.fn();
const transactions = load('engine/hooks/changelly/useChangellyTransactions.ts', {
    '@tanstack/react-query': query, '../../queries': queries, '../../utils/orders': imports['../../engine/utils/orders'], '../appstate': { useCurrentAddress },
    './useChangellyEvents': { useChangellyEvents: () => ({ removeObsoleteEvents: jest.fn() }) },
    '../../api/changelly/fetchChangellyUserTransactions': { fetchChangellyUserTransactions: list },
});
const { OrdersList } = load('components/orders/OrdersList.tsx', {
    ...imports, './OrderItemView': { OrderItemView }, '../../engine/hooks/changelly/useChangellyTransactions': transactions,
});
const tick = ms => act(async () => { await jest.advanceTimersByTimeAsync(ms); });
const render = element => act(async () => { root.render(h(query.QueryClientProvider, { client }, element)); });

beforeEach(() => {
    jest.useFakeTimers();
    wallet = 'wallet';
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
    query.onlineManager.setOnline(true);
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

test.each([
    ['finished', 'success', 0], ['failed', 'failure', 0],
    ['finished', 'success', 5000], ['failed', 'failure', 5000],
])('return and reopen offline after %s (%s), delay %i ms', async (status, key, delay) => {
    list.mockReset().mockResolvedValue({ ok: true, data: [order('hold')] });
    const screen = open => h(require('react').Fragment, null, h(OrdersList), open && h(ChangellyOrderFragment));
    await render(screen(false));
    await tick(10);
    expect(labels()).toContain(ru.order.underReview);
    pressRow();
    await render(screen(true));
    await tick(10);
    expectHeld();
    details.mockResolvedValue(order(status));
    await tick(5000);
    expect(labels()).toContain(ru.order.info.title[key]);
    await tick(delay);
    expect(list).toHaveBeenCalledTimes(delay ? 3 : 2);
    query.onlineManager.setOnline(false);
    await render(screen(false));
    await tick(10);
    const row = labels().includes(ru.order.info.status[key]);
    expect(client.getQueryData(['changelly', 'transaction', 'fixture'])).toBeUndefined();
    pressRow();
    await render(screen(true));
    await tick(5001);
    expect(details).toHaveBeenCalledTimes(2);
    expect({ row, route: route.changellyTransaction.status, reopened: labels().includes(ru.order.info.title[key]) })
        .toEqual({ row: true, route: status, reopened: true });
});

test.each([['finished', 'success'], ['failed', 'failure']])('offline %s route with cached hold', async (status, key) => {
    query.onlineManager.setOnline(false);
    route = { changellyTransaction: order(status) };
    client.setQueryData(['changelly', 'transaction', 'fixture'], order('hold'));
    await render(h(ChangellyOrderFragment));
    expect(details).not.toHaveBeenCalled();
    expect(labels()).toContain(ru.order.info.title[key]);
});

test.each(['finished', 'failed'])('late %s after wallet switch and older list response', async status => {
    const first = queries.Queries.Changelly(wallet).Transactions();
    const second = queries.Queries.Changelly('other').Transactions();
    const sibling = { ...order('waiting'), id: 'sibling' };
    const unrelated = { ...order('sending'), id: 'unrelated' };
    client.setQueryData(first, [order('hold'), sibling]);
    let resolveList, resolveDetail;
    list.mockReset().mockImplementationOnce(() => new Promise(resolve => { resolveList = resolve; }))
        .mockResolvedValue({ ok: true, data: [unrelated] });
    details.mockImplementation(() => new Promise(resolve => { resolveDetail = resolve; }));
    const screen = () => h(require('react').Fragment, null,
        h(OrdersList, { key: wallet }), h(ChangellyOrderFragment));
    await render(screen());
    expectHeld();
    wallet = 'other';
    await render(screen());
    await tick(10);
    expect(list.mock.calls.map(([params]) => params.wallet.ton)).toEqual(['wallet', 'other']);
    expect(client.getQueryData(second)).toEqual([unrelated]);
    resolveDetail(order(status));
    await tick(10);
    expect(client.getQueryData(second)).toEqual([unrelated]);
    expect(client.getQueryData(first)).toEqual([order(status), sibling]);
    const progressed = { ...sibling, status: 'confirming' };
    resolveList({ ok: true, data: [progressed, order('hold')] });
    await tick(10);
    expect(client.getQueryData(first)).toEqual([progressed, order(status)]);
    expect(client.getQueryData(second)).toEqual([unrelated]);
});

test.each([['hold', 'new'], ['hold', 'waiting'], ['waiting', 'waiting']])(
    'list %s, detail hold, stale %s poll cannot restore Send offline', async (start, stale) => {
        list.mockReset().mockResolvedValueOnce({ ok: true, data: [order(start)] })
            .mockResolvedValue({ ok: true, data: [order(stale)] });
        const screen = open => h(require('react').Fragment, null, h(OrdersList), open && h(ChangellyOrderFragment));
        await render(screen(false));
        await tick(10);
        pressRow();
        await render(screen(true));
        await tick(10);
        expectHeld();
        await tick(5000);
        expect(list).toHaveBeenCalledTimes(2);
        expectHeld();
        query.onlineManager.setOnline(false);
        await render(screen(false));
        await tick(10);
        expect(client.getQueryData(['changelly', 'transaction', 'fixture'])).toBeUndefined();
        pressRow();
        await render(null);
        await tick(10);
        expect(client.getQueryData(queries.Queries.Changelly(wallet).Transactions())).toBeUndefined();
        await render(h(ChangellyOrderFragment));
        await tick(10);
        expect(details).toHaveBeenCalledTimes(2);
        expect({ route: route.changellyTransaction.status, send: labels().includes(ru.common.send) })
            .toEqual({ route: 'hold', send: false });
        expectHeld();
    }
);

test.each([['waiting', 'finished', 'success'], ['new', 'failed', 'failure']])(
    'mounted waiting route ignores stale %s after hold and reaches %s', async (stale, final, key) => {
        route = { changellyTransaction: order('waiting') };
        details.mockResolvedValueOnce(order('waiting')).mockResolvedValueOnce(order('hold'))
            .mockResolvedValueOnce(order(stale)).mockResolvedValueOnce(order('confirming'))
            .mockResolvedValueOnce(order(final));
        await render(h(ChangellyOrderFragment));
        await tick(10);
        expect(labels()).toContain(ru.common.send);
        await tick(5000);
        expectHeld();
        await tick(5000);
        expect(labels()).not.toContain(ru.common.send);
        expectHeld();
        await tick(5000);
        expect(labels()).toContain(ru.order.info.title.pending);
        expect(labels()).not.toContain(ru.common.send);
        await tick(5000);
        expect(labels()).toContain(ru.order.info.title[key]);
        await tick(10000);
        expect(details).toHaveBeenCalledTimes(5);
    }
);
