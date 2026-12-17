import { Address, beginCell, Cell } from '@ton/core';
import { valueText } from '../../components/ValueComponent';
import type { GaslessMessage } from '../../engine/api/gasless/fetchGaslessEstimate';
import { queryClient } from '../../engine/clients';
import { Queries } from '../../engine/queries';
import { OperationType, parseMessageBody } from '../../engine/transactions/parseMessageBody';
import { getGaslessRecipientAmount, updateTargetAmount } from './updateTargetAmount';

jest.mock('../../engine/clients', () => ({
    queryClient: new (jest.requireActual('@tanstack/react-query').QueryClient)()
}));
jest.mock('react-native', () => ({}));
jest.mock('react-native-localize', () => ({
    getNumberFormatSettings: () => ({ decimalSeparator: '.', groupingSeparator: ',' })
}));

const owner = new Address(0, Buffer.alloc(32, 1));
const target = new Address(0, Buffer.alloc(32, 2));
const walletAddress = new Address(0, Buffer.alloc(32, 3));
const relayerAddress = new Address(0, Buffer.alloc(32, 4));
const targetAmount = 100n;
const relayerFee = 12n;
const queryId = (1n << 64n) - 1n;
const inlineMemo = 'unchanged inline payload';
const paymentArgs = {
    amount: targetAmount + 1n, owner, walletAddress, targetAddress: target,
    relayerAddress, adjustEstimateAmount: 1n, isTestnet: true
};

function message(destination: Address, amount: bigint): GaslessMessage {
    const body = beginCell()
        .storeUint(OperationType.JettonTransfer, 32)
        .storeUint(queryId, 64)
        .storeCoins(amount)
        .storeAddress(destination)
        .storeAddress(owner)
        .storeMaybeRef(null)
        .storeCoins(1n)
        .storeBit(false)
        .storeStringTail(inlineMemo)
        .endCell();
    return {
        address: walletAddress.toRawString(),
        amount: '50000000',
        payload: body.toBoc({ idx: false }).toString('hex')
    };
}

function readTransfer(message: GaslessMessage) {
    const parsed = parseMessageBody(Cell.fromBoc(Buffer.from(message.payload!, 'hex'))[0]);
    if (parsed?.type !== 'jetton::transfer') {
        throw Error('Expected a Jetton transfer');
    }
    return parsed.data;
}

function setBalance(balance: bigint) {
    queryClient.setQueryData(Queries.HintsFull(owner.toString({ testOnly: true })), {
        addressesIndex: { [walletAddress.toString({ testOnly: true })]: 0 },
        hints: [{ balance: balance.toString() }]
    });
}

beforeEach(() => queryClient.clear());

describe('gasless amount at the cached balance boundary', () => {
    it.each([
        { balanceDelta: -1n, adjust: 1n, expected: 99n },
        { balanceDelta: 0n, adjust: 1n, expected: 100n },
        { balanceDelta: 1n, adjust: 1n, expected: 101n },
        { balanceDelta: 1n, adjust: 5n, expected: 101n }
    ])('caps the recipient payment at balance delta $balanceDelta and adjustment $adjust', ({ balanceDelta, adjust, expected }) => {
        const balance = targetAmount + relayerFee + balanceDelta;
        setBalance(balance);
        const fee = message(relayerAddress, relayerFee);
        const payment = message(target, targetAmount);
        const [updatedFee, updatedPayment] = updateTargetAmount({
            ...paymentArgs, amount: targetAmount + adjust, messages: [fee, payment], adjustEstimateAmount: adjust
        });
        const signedTransfer = readTransfer(updatedPayment);
        expect(updatedFee).toBe(fee);
        expect(signedTransfer.amount).toBe(expected);
        expect(signedTransfer.queryId).toBe(queryId);
        expect(signedTransfer.forwardPayload?.beginParse().loadStringTail()).toBe(inlineMemo);
        expect(getGaslessRecipientAmount([updatedFee, updatedPayment], walletAddress, target)).toBe(signedTransfer.amount);
        expect(readTransfer(updatedFee).amount + signedTransfer.amount).toBeLessThanOrEqual(balance);
    });

    it.each([0n, relayerFee - 1n, relayerFee])('rejects a known balance of %s with no spendable amount after the fee', balance => {
        setBalance(balance);
        const messages = [message(relayerAddress, relayerFee), message(target, targetAmount)];
        expect(() => updateTargetAmount({ ...paymentArgs, messages })).toThrow('Insufficient balance for gasless transfer');
        expect(readTransfer(messages[0]).amount).toBe(relayerFee);
        expect(readTransfer(messages[1]).amount).toBe(targetAmount);
    });

    it.each([false, true])('caps a higher relay estimate at the amount the user requested (cached balance %s)', withBalance => {
        if (withBalance) {
            setBalance(500n);
        }
        const requested = targetAmount - 1n;
        const messages = [message(relayerAddress, relayerFee), message(target, targetAmount)];
        const finalMessages = updateTargetAmount({ ...paymentArgs, amount: requested, messages });
        expect(finalMessages[0]).toBe(messages[0]);
        expect(readTransfer(finalMessages[1]).amount).toBe(requested);
        expect(getGaslessRecipientAmount(finalMessages, walletAddress, target)).toBe(requested);
    });

    it('does not present a recipient amount for an absent or ambiguous recipient', () => {
        const fee = message(relayerAddress, relayerFee);
        const payment = message(target, targetAmount);
        expect(getGaslessRecipientAmount([fee], walletAddress, target)).toBeUndefined();
        expect(getGaslessRecipientAmount([fee, payment, payment], walletAddress, target)).toBeUndefined();
    });

    it('can display the final recipient amount down to its last token unit', () => {
        const estimated = 12_000_002n;
        setBalance(estimated + relayerFee - 1n);
        const messages = [message(relayerAddress, relayerFee), message(target, estimated)];
        const finalized = updateTargetAmount({ ...paymentArgs, amount: estimated + 1n, messages });
        const preview = getGaslessRecipientAmount(finalized, walletAddress, target);
        expect(preview).toBe(12_000_001n);
        expect(valueText({ value: preview!, decimals: 6, forcePrecision: true }).join('')).toBe('12.000001');
    });
});
