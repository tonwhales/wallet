import { Payment, PaymentJournal, resolvePayment, UncertainPayment } from './paymentJournal';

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

function rpc(value: unknown, height = 89) {
    return {
        getSignatureStatuses: jest.fn().mockResolvedValue({ value: [value] }),
        getBlockHeight: jest.fn().mockResolvedValue(height),
        getFirstAvailableBlock: jest.fn().mockResolvedValue(0)
    };
}
const success = { confirmationStatus: 'finalized', err: null };
it('distinguishes confirmed, finalized success and finalized execution failure', async () => {
    const client = rpc(success);
    expect(await resolvePayment(payment, client, rpc(null))).toBe('sent');
    expect(client.getSignatureStatuses).toHaveBeenCalledWith(['first'], { searchTransactionHistory: true });
    expect(await resolvePayment(payment, rpc({ ...success, err: {} }), rpc(null))).toBe('failed');
    expect(await resolvePayment(payment, rpc({ ...success, confirmationStatus: 'confirmed' }), rpc(null))).toBe('checking');
});
it('does not expire at the height boundary, on disagreement or without a known lifetime', async () => {
    expect(await resolvePayment(payment, rpc(null, 88), rpc(null))).toBe('checking');
    expect(await resolvePayment(payment, rpc(null), rpc(null, 88))).toBe('checking');
    expect(await resolvePayment({ ...payment, lastValidBlockHeight: 0 }, rpc(null), rpc(null))).toBe('checking');
    expect(await resolvePayment(payment, rpc(null), rpc(success))).toBe('checking');
    expect(await resolvePayment(payment, rpc(null), rpc(null))).toBe('failed');
});
it('checks history again after expiry and tolerates a failed RPC without inferring absence', async () => {
    const rpcA = rpc(success);
    rpcA.getSignatureStatuses.mockResolvedValueOnce({ value: [null] });
    expect(await resolvePayment(payment, rpcA, rpc(success))).toBe('sent');
    rpcA.getSignatureStatuses.mockRejectedValue(Error('offline'));
    expect(await resolvePayment(payment, rpcA, rpc(null))).toBe('checking');
    expect(await resolvePayment(payment, rpcA, rpc(success))).toBe('sent');
});

it('does not infer failure from stale or truncated history', async () => {
    expect(await resolvePayment(payment, rpc(null, 500), rpc(null, 500))).toBe('checking');
    const incomplete = rpc(null);
    incomplete.getFirstAvailableBlock.mockResolvedValue(90);
    expect(await resolvePayment(payment, rpc(null), incomplete)).toBe('checking');
    expect(await resolvePayment(payment, rpc(success, 500), incomplete)).toBe('sent');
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
