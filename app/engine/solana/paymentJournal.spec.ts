import { Payment, PaymentJournal, resolvePayment, StatusClient, UncertainPayment } from './paymentJournal';

const payment: Payment = {
    signature: 'first', intent: 'rent', time: 100, blockhash: 'block', lastValidBlockHeight: 88, state: 'checking'
};
function fixture() {
    const values = new Map<string, string>();
    const store = { getString: (key: string) => values.get(key), set: (k: string, v: string) => values.set(k, v) };
    const open = (owner = 'A', testnet = false) => new PaymentJournal(store, owner, testnet);
    return { store, open };
}

it('persists before transport and excludes a concurrent or restarted duplicate only in the same scope', async () => {
    const { open } = fixture();
    let finish!: (value: string) => void;
    const sending = open().dispatch(payment, () => {
        expect(open().read()).toEqual([payment]);
        return new Promise(resolve => { finish = resolve; });
    });
    const duplicate = jest.fn();
    await expect(open().dispatch({ ...payment, signature: 'new' }, duplicate)).rejects.toBeInstanceOf(UncertainPayment);
    expect(duplicate).not.toHaveBeenCalled();
    expect(() => open('B').check('rent')).not.toThrow();
    expect(() => open('A', true).check('rent')).not.toThrow();
    await open().dispatch({ ...payment, intent: 'other', signature: 'second' }, async () => 'second');
    finish('first');
    await sending;
    expect(open().read()).toHaveLength(2);
    open().resolve('first', 'failed');
    expect(() => open().check('rent')).not.toThrow();
    expect(() => open().check('other')).toThrow(UncertainPayment);
});

it.each(['silent', 'throw', 'broken'])('blocks transport on %s storage failure', async mode => {
    const { open, store } = fixture();
    if (mode === 'broken') store.set(open().key, '[');
    else jest.spyOn(store, 'set').mockImplementation(() => {
        if (mode === 'throw') throw Error('disk');
        return new Map();
    });
    const broadcast = jest.fn();
    await expect(open().dispatch(payment, broadcast)).rejects.toThrow();
    expect(broadcast).not.toHaveBeenCalled();
});

const owner = '11111111111111111111111111111112';
const skippedSlots = 1000;
type Tx = { signature: string, slot: number, err: unknown };
const filler = (count: number, slot: number): Tx[] => Array.from({ length: count }, (_, i) => ({ signature: `tx-${slot}-${i}`, slot, err: null }));

function rpc(value: unknown, height = 89, history: Tx[] = []) {
    return {
        getSignatureStatuses: jest.fn().mockResolvedValue({ value: [value] }),
        getEpochInfo: jest.fn().mockResolvedValue({ absoluteSlot: height + skippedSlots, blockHeight: height }),
        getFirstAvailableBlock: jest.fn().mockResolvedValue(0),
        getSignaturesForAddress: jest.fn(async (_: unknown, { limit, before }: { limit: number, before?: string }) => {
            const start = before ? history.findIndex(tx => tx.signature === before) + 1 : 0;
            return history.slice(start, start + limit);
        })
    };
}
const resolve = (item: Payment, primary: unknown, fallback: unknown) =>
    resolvePayment(owner, item, primary as StatusClient, fallback as StatusClient);
const success = { confirmationStatus: 'finalized', err: null };
it('distinguishes confirmed, finalized success and finalized execution failure', async () => {
    const client = rpc(success);
    expect(await resolve(payment, client, rpc(null))).toBe('sent');
    expect(client.getSignatureStatuses).toHaveBeenCalledWith(['first'], { searchTransactionHistory: true });
    expect(await resolve(payment, rpc({ ...success, err: {} }), rpc(null))).toBe('failed');
    expect(await resolve(payment, rpc({ ...success, confirmationStatus: 'confirmed' }), rpc(null))).toBe('checking');
});
it('does not expire at the height boundary, on disagreement or without a known lifetime', async () => {
    expect(await resolve(payment, rpc(null, 88), rpc(null))).toBe('checking');
    expect(await resolve(payment, rpc(null), rpc(null, 88))).toBe('checking');
    expect(await resolve({ ...payment, lastValidBlockHeight: 0 }, rpc(null, 90000), rpc(null, 90000))).toBe('checking');
    expect(await resolve(payment, rpc(null), rpc({ ...success, confirmationStatus: 'confirmed' }))).toBe('checking');
    expect(await resolve(payment, rpc(null), rpc(success))).toBe('sent');
    expect(await resolve(payment, rpc(null), rpc(null))).toBe('failed');
});
it('checks history again after expiry and tolerates a failed RPC without inferring absence', async () => {
    const rpcA = rpc(success);
    rpcA.getSignatureStatuses.mockResolvedValueOnce({ value: [null] });
    expect(await resolve(payment, rpcA, rpc(success))).toBe('sent');
    rpcA.getSignatureStatuses.mockRejectedValue(Error('offline'));
    expect(await resolve(payment, rpcA, rpc(null))).toBe('checking');
    expect(await resolve(payment, rpcA, rpc(success))).toBe('sent');
});

describe('long after expiry', () => {
    const height = 1_000_000;
    const signedAfter = height + skippedSlots - 2 * (height - payment.lastValidBlockHeight + 400);
    const late: Payment = { ...payment, lastValidBlockHeight: height - 5000 };
    const lateSignedAfter = height + skippedSlots - 2 * (5000 + 400);

    it('releases once both nodes hold complete history without the payment', async () => {
        expect(signedAfter).toBeLessThan(0);
        expect(await resolve(payment, rpc(null, height), rpc(null, height))).toBe('failed');
        const covered = rpc(null, height, [...filler(3, height), ...filler(200, lateSignedAfter - 1)]);
        covered.getFirstAvailableBlock.mockResolvedValue(lateSignedAfter);
        expect(await resolve(late, covered, covered)).toBe('failed');
        expect(covered.getSignaturesForAddress).toHaveBeenCalledTimes(2);
    });
    it('stays locked when a node does not keep that period', async () => {
        const pruned = rpc(null, height);
        pruned.getFirstAvailableBlock.mockResolvedValue(lateSignedAfter + 1);
        expect(await resolve(late, rpc(null, height), pruned)).toBe('checking');
        expect(await resolve(late, pruned, rpc(null, height))).toBe('checking');
    });
    it.each([[null, 'sent'], [{ InstructionError: [] }, 'failed']])('trusts address history over a missing status, err %j', async (err, state) => {
        const landed = rpc(null, height, [...filler(150, height), { signature: 'first', slot: height - 5100, err }]);
        expect(await resolve(late, rpc(null, height), landed)).toBe(state);
        expect(landed.getSignaturesForAddress).toHaveBeenCalledTimes(2);
    });
    it('stays locked when the address history cannot be read to the end', async () => {
        const broken = rpc(null, height);
        broken.getSignaturesForAddress.mockRejectedValue(Error('Failed to query long-term storage'));
        expect(await resolve(late, rpc(null, height), broken)).toBe('checking');
        const busy = rpc(null, height, filler(5000, height));
        expect(await resolve(late, rpc(null, height), busy)).toBe('checking');
        expect(busy.getSignaturesForAddress).toHaveBeenCalledTimes(4);
    });
    it.each([[null, 'sent'], [{ InstructionError: [] }, 'failed']])('trusts a finalized result from one node while the other fails, err %j', async (err, state) => {
        const broken = rpc(null, height);
        broken.getSignaturesForAddress.mockRejectedValue(Error('429'));
        expect(await resolve(late, broken, rpc({ ...success, err }, height))).toBe(state);
    });
    it('requires every next page from a server that has already seen the previous one', async () => {
        const client = rpc(null, height, [...filler(100, height + skippedSlots), ...filler(3, lateSignedAfter - 1)]);
        expect(await resolve(late, rpc(null, height), client)).toBe('failed');
        expect(client.getSignaturesForAddress.mock.calls[1][1]).toMatchObject({ minContextSlot: height + skippedSlots });
    });
    it('requires finalized history past expiry from the server that answers', async () => {
        const client = rpc(null, height);
        await resolve(late, client, client);
        expect(client.getEpochInfo).toHaveBeenCalledWith('finalized');
        expect(client.getSignaturesForAddress).toHaveBeenCalledWith(
            expect.objectContaining({}), { limit: 100, before: undefined, minContextSlot: height + skippedSlots - 4999 }, 'finalized');
    });
});

it('preserves a damaged intent lock while allowing unrelated payments', async () => {
    const { open, store } = fixture();
    const journal = open();
    store.set(journal.key, JSON.stringify([{ intent: 'damaged' }, payment]));
    expect(() => journal.check('rent')).toThrow(UncertainPayment);
    await journal.dispatch({ ...payment, intent: 'other', signature: 'second' }, async () => 'second');
    expect(() => open().check('damaged')).toThrow();
    expect(open().read()).toHaveLength(2);
});
