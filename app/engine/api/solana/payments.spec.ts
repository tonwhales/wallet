import { VersionedTransaction } from '@solana/web3.js';
import bs58 from 'bs58';
import vectors from '../../solana/intent.vectors.json';
import { PaymentRefused, PaymentUnreachable, preparePayment, submitPayment, paymentStatuses } from './payments';
jest.mock('../../resolveWhalesConnectEndpoint', () => ({ resolveWhalesConnectEndpoint: () => 'https://test.invalid' }));
const { owner, transaction } = vectors.find((v) => v.name.toLowerCase().includes('co-sign'))!;
const tx = VersionedTransaction.deserialize(Buffer.from(transaction, 'base64'));
const signature = bs58.encode(tx.signatures[0]),
    other = bs58.encode(tx.signatures[1]);
const preparation = 'opaque-preparation';
const input = { owner, transaction, preparation };
const answer = { blockhash: tx.message.recentBlockhash, lastValidBlockHeight: 250, validForMs: 31000, preparation };
const receipt = { signature, state: 'checking', broadcast: true, createdAt: 1, updatedAt: 2 };
const items = [
    { signature, preparation },
    { signature: other, preparation }
];
const request = jest.fn();
const original = global.fetch;
beforeEach(() => {
    request.mockReset();
    global.fetch = request;
});
afterEach(() => {
    global.fetch = original;
    jest.useRealTimers();
});
function reply(data: unknown, status = 200) {
    request.mockResolvedValueOnce(new Response(typeof data === 'string' ? data : JSON.stringify(data), { status }));
}
const prepare = (signal = new AbortController().signal) =>
    preparePayment(true, { owner, transaction, refreshOf: preparation }, signal);
const submit = () => submitPayment(false, input);
const statuses = () => paymentStatuses(true, items);
it('uses the correct routes, bodies and validated fields only', async () => {
    reply({ ...answer, ok: true, extra: 1 });
    expect(await prepare()).toEqual(answer);
    reply({ ok: true, receipt: { ...receipt, extra: 1 } });
    expect(await submit()).toEqual(receipt);
    const values = [receipt, { signature: other, state: 'not_submitted' }];
    reply({ ok: true, statuses: values });
    expect(await statuses()).toEqual(values);
    for (const [i, path] of ['devnet/prepare', 'mainnet/submit', 'devnet/statuses'].entries()) {
        const [url, config] = request.mock.calls[i];
        expect(url).toBe('https://test.invalid/solana/payments/v1/' + path);
        expect(config.method).toBe('POST');
        expect(JSON.parse(config.body)).toEqual([{ owner, transaction, refreshOf: preparation }, input, { items }][i]);
    }
});
it('accepts only known refusals on 200 and strips unrecognized fields', async () => {
    reply({ ok: false, code: 'PAYMENT_OPEN', receipt: { ...receipt, signature: other, transaction }, preparation });
    const error = await submit().catch((e) => e);
    expect(error).toBeInstanceOf(PaymentRefused);
    expect(error.receipt.signature).toBe(other);
    expect(JSON.stringify(error)).not.toContain(transaction);
    expect(JSON.stringify(error)).not.toContain(preparation);
});
it.each([201, 400, 429, 500, 502])('never trusts a code on HTTP %i', async (status) => {
    reply({ ok: false, code: 'PAYMENT_OPEN' }, status);
    await expect(submit()).rejects.toBeInstanceOf(PaymentUnreachable);
});
it.each([
    '<html>',
    '{',
    null,
    {},
    { ok: false, code: 'FUTURE' },
    { ok: false, code: 'PAYMENT_OPEN', receipt: {} },
    { ok: true, receipt: { ...receipt, signature: other } },
    { ok: true, receipt: { ...receipt, broadcast: 'false' } },
    { ok: true, receipt: { ...receipt, createdAt: null } },
    { ok: true, receipt: { ...receipt, state: 1 } }
])('fails closed on malformed response %#', async (value) => {
    reply(value);
    await expect(submit()).rejects.toBeInstanceOf(PaymentUnreachable);
});
it.each([
    { blockhash: '0' },
    { blockhash: '1'.repeat(31) },
    { validForMs: 0 },
    { lastValidBlockHeight: 1.5 },
    { preparation: '' }
])('checks all preparation fields %#', async (change) => {
    reply({ ok: true, ...answer, ...change });
    await expect(prepare()).rejects.toBeInstanceOf(PaymentUnreachable);
});
it('maps future states to checking and validates batch order and length', async () => {
    reply({ ok: true, receipt: { ...receipt, state: 'future' } });
    expect(await submit()).toEqual(receipt);
    const synthetic = { signature: other, state: 'unknown' };
    for (const bad of [[receipt], [synthetic, receipt], [receipt, { ...synthetic, state: 'landed' }]]) {
        reply({ ok: true, statuses: bad });
        await expect(statuses()).rejects.toBeInstanceOf(PaymentUnreachable);
    }
});
it('discards transport secrets and does not retry', async () => {
    request.mockRejectedValueOnce(Object.assign(Error(transaction), { config: input }));
    const e = await submit().catch((e) => e);
    expect(e).toBeInstanceOf(PaymentUnreachable);
    for (const secret of [preparation, transaction])
        expect(JSON.stringify(e) + String(e) + e.stack).not.toContain(secret);
    expect(request).toHaveBeenCalledTimes(1);
});
it('aborts preparation and does not start an already cancelled call', async () => {
    const c = new AbortController();
    request.mockReturnValue(new Promise(() => {}));
    const pending = prepare(c.signal);
    c.abort();
    await expect(pending).rejects.toBeInstanceOf(PaymentUnreachable);
    await expect(prepare(c.signal)).rejects.toBeInstanceOf(PaymentUnreachable);
    expect(request).toHaveBeenCalledTimes(1);
});
it.each([
    [8000, prepare],
    [10000, submit],
    [5000, statuses]
] as const)('cancels after %i ms without retrying', async (ms, call) => {
    jest.useFakeTimers();
    request.mockReturnValue(new Promise(() => {}));
    const result = expect(call()).rejects.toBeInstanceOf(PaymentUnreachable);
    jest.advanceTimersByTime(ms - 1);
    expect(request.mock.calls[0][1].signal.aborted).toBe(false);
    jest.advanceTimersByTime(1);
    await result;
    expect(request.mock.calls[0][1].signal.aborted).toBe(true);
    expect(request).toHaveBeenCalledTimes(1);
});
it('does not trust a refusal thrown by the transport', async () => {
    request.mockRejectedValueOnce(Object.assign(new PaymentRefused('PAYMENT_OPEN'), { config: input }));
    await expect(submit()).rejects.toBeInstanceOf(PaymentUnreachable);
});
it('checks unknown states conservatively on synthetic statuses too', async () => {
    reply({
        ok: true,
        statuses: [
            { signature, state: 'future' },
            { signature: other, state: 'unknown' }
        ]
    });
    expect((await statuses())[0].state).toBe('checking');
});
