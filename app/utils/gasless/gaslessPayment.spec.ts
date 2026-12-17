import { Address, beginCell, Cell, comment } from '@ton/core';
import axios from 'axios';
import { fetchGaslessEstimate, type GaslessMessage } from '../../engine/api/gasless/fetchGaslessEstimate';
import { fetchGaslessSend, GaslessSendError } from '../../engine/api/gasless/fetchGaslessSend';
import { queryClient } from '../../engine/clients';
import { Queries } from '../../engine/queries';
import { parseMessageBody } from '../../engine/transactions/parseMessageBody';
import { createJettonOrder, createSimpleOrder } from '../../fragments/secure/ops/Order';
import { updateTargetAmount } from './updateTargetAmount';

jest.mock('axios', () => ({ post: jest.fn() }));
jest.mock('../../engine/clients', () => ({
    queryClient: new (jest.requireActual('@tanstack/react-query').QueryClient)(),
    whalesConnectEndpoint: 'https://gasless.invalid'
}));

const owner = new Address(0, Buffer.alloc(32, 1));
const target = new Address(0, Buffer.alloc(32, 2));
const tokenWallet = new Address(0, Buffer.alloc(32, 3));
const relayer = new Address(0, Buffer.alloc(32, 4));
const jettonMaster = new Address(0, Buffer.alloc(32, 5));

const forwardTon = 1n;
const txTon = 50_000_000n;
const targetAmount = 999_999n;
const relayerFee = 12n;
const customPayload = beginCell().storeUint(42, 8).endCell();
const forwardPayload = comment('offline transfer');

function jettonOrder(destination: Address, amount: bigint) {
    return createJettonOrder({
        wallet: tokenWallet, target: destination.toString({ testOnly: true }),
        responseTarget: owner, text: null, amount, tonAmount: forwardTon,
        txAmount: txTon, customPayload, payload: forwardPayload, stateInit: null,
        validUntil: 1_700_000_000
    }, true);
}

function estimateMessage(destination: Address, amount: bigint): GaslessMessage {
    const [order] = jettonOrder(destination, amount).messages;
    return {
        address: order.target,
        amount: order.amount.toString(),
        payload: order.payload!.toBoc({ idx: false }).toString('hex')
    };
}

function decodeMessage(message: GaslessMessage) {
    const body = Cell.fromBoc(Buffer.from(message.payload!, 'hex'))[0];
    const parsed = parseMessageBody(body);
    if (parsed?.type !== 'jetton::transfer') {
        throw Error('Expected Jetton transfer body');
    }
    return parsed.data;
}

beforeEach(() => {
    queryClient.clear();
    jest.mocked(axios.post).mockReset();
});

it('preserves TON target, nanocoins, text and pay-all selection in the order', () => {
    const amount = 9_007_199_254_740_993n;
    const order = createSimpleOrder({
        target: target.toString(), text: 'offline transfer', amount,
        amountAll: true, payload: null, stateInit: null
    });
    const [message] = order.messages;
    expect(Address.parse(message.target).equals(target)).toBe(true);
    expect(message.amount).toBe(amount);
    expect(message.amountAll).toBe(true);
    expect(message.payload?.equals(forwardPayload)).toBe(true);
});

it('keeps Jetton quantity and forwarded TON separate from the outer TON amount', () => {
    const order = jettonOrder(target, targetAmount);
    const [message] = order.messages;
    const destination = Address.parseFriendly(message.target);
    expect(destination.isTestOnly).toBe(true);
    expect(destination.address.equals(tokenWallet)).toBe(true);
    expect(message.amount).toBe(txTon);
    expect(message.amountAll).toBe(false);
    expect(order.validUntil).toBe(1_700_000_000);
    const transfer = decodeMessage(estimateMessage(target, targetAmount));
    expect(transfer.amount).toBe(targetAmount);
    expect(transfer.forwardTonAmount).toBe(forwardTon);
    expect(transfer.destination.equals(target)).toBe(true);
    expect(transfer.responseDestination?.equals(owner)).toBe(true);
    expect(transfer.customPayload?.equals(customPayload)).toBe(true);
    expect(transfer.forwardPayload?.equals(forwardPayload)).toBe(true);
});

it('reduces the recipient amount when fee plus amount exceeds the cached Jetton balance', () => {
    const feeMessage = estimateMessage(relayer, relayerFee);
    const targetMessage = estimateMessage(target, targetAmount);
    const unrelated = { address: jettonMaster.toRawString(), amount: '1' };
    const balance = targetAmount + relayerFee - 3n;
    queryClient.setQueryData(Queries.HintsFull(owner.toString({ testOnly: true })), {
        addressesIndex: { [tokenWallet.toString({ testOnly: true })]: 0 },
        hints: [{ balance: balance.toString() }]
    });
    const messages = updateTargetAmount({
        amount: targetAmount + 1n, messages: [feeMessage, targetMessage, unrelated],
        relayerAddress: relayer, targetAddress: target, owner, walletAddress: tokenWallet,
        adjustEstimateAmount: 1n, isTestnet: true
    });
    expect(messages[0]).toBe(feeMessage);
    expect(messages[2]).toBe(unrelated);
    expect(messages[1].amount).toBe(targetMessage.amount);
    const original = decodeMessage(targetMessage);
    const updated = decodeMessage(messages[1]);
    expect(updated.amount).toBe(balance - relayerFee);
    expect(updated.queryId).toBe(original.queryId);
    expect(updated.forwardTonAmount).toBe(original.forwardTonAmount);
    expect(updated.destination.equals(original.destination)).toBe(true);
    expect(updated.responseDestination?.equals(owner)).toBe(true);
    expect(updated.customPayload?.equals(customPayload)).toBe(true);
    expect(updated.forwardPayload?.equals(forwardPayload)).toBe(true);
    expect(decodeMessage(feeMessage).amount).toBe(relayerFee);
});

it('keeps the estimate intact when it has no matching relayer transfer or balance', () => {
    const args = {
        amount: targetAmount, relayerAddress: relayer, targetAddress: target,
        owner, walletAddress: tokenWallet, adjustEstimateAmount: 1n, isTestnet: true
    };
    const recipientOnly = [estimateMessage(target, targetAmount)];
    expect(updateTargetAmount({ ...args, messages: recipientOnly })).toBe(recipientOnly);
    const messages = [estimateMessage(relayer, relayerFee), ...recipientOnly];
    expect(updateTargetAmount({ ...args, messages })).toBe(messages);
});

it('routes estimates and sends to the selected network and preserves relayer error codes', async () => {
    const estimateInput = { wallet_address: owner.toRawString(), wallet_public_key: 'offline', messages: [{ boc: 'test-boc' }] };
    const estimated = {
        ok: true, relay_address: relayer.toString(), commission: relayerFee.toString(),
        from: owner.toString(), valid_until: 1_700_000_000, messages: [estimateMessage(target, targetAmount)]
    };
    jest.mocked(axios.post).mockResolvedValueOnce({ data: estimated });
    await expect(fetchGaslessEstimate(jettonMaster, true, estimateInput)).resolves.toEqual(estimated);
    expect(axios.post).toHaveBeenNthCalledWith(1, 'https://gasless.invalid/gasless/testnet/estimate',
        { data: estimateInput, master: jettonMaster.toRawString() }, { method: 'POST' });
    const signedInput = { wallet_public_key: 'offline', boc: 'signed-test-boc' };
    const relayerReply = { ok: false, error: GaslessSendError.Cooldown };
    jest.mocked(axios.post).mockResolvedValueOnce({ status: 200, data: relayerReply });
    await expect(fetchGaslessSend(signedInput, true)).resolves.toEqual(relayerReply);
    expect(axios.post).toHaveBeenNthCalledWith(2, 'https://gasless.invalid/gasless/testnet/send', signedInput, { method: 'POST' });
});

it('rejects invalid gasless responses before treating them as successful', async () => {
    const estimateInput = { wallet_address: owner.toRawString(), wallet_public_key: 'offline', messages: [] };
    jest.mocked(axios.post).mockResolvedValueOnce({ data: { ok: true, valid_until: 'invalid' } });
    await expect(fetchGaslessEstimate(jettonMaster, false, estimateInput)).rejects.toThrow('Invalid gasless estimate response');
    const signedInput = { wallet_public_key: 'offline', boc: 'signed-test-boc' };
    jest.mocked(axios.post).mockResolvedValueOnce({ status: 503, data: { ok: true } });
    await expect(fetchGaslessSend(signedInput, false)).rejects.toThrow('Failed to fetch gasless send');
    jest.mocked(axios.post).mockResolvedValueOnce({ status: 200, data: { ok: 'true' } });
    await expect(fetchGaslessSend(signedInput, false)).rejects.toThrow('Invalid gasless send response');
});
