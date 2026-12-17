import { Address, beginCell, Cell } from "@ton/core";
import { GaslessMessage } from "../../engine/api/gasless/fetchGaslessEstimate";
import { OperationType } from "../../engine/transactions/parseMessageBody";
import { queryClient } from "../../engine/clients";
import { Queries } from "../../engine/queries";
import { getQueryData } from "../../engine/utils/getQueryData";
import { HintsFull } from "../../engine/hooks/jettons/useHintsFull";

function* readJettonTransfers(messages: GaslessMessage[], walletAddress: Address) {
    for (const [index, message] of messages.entries()) {
        if (!message.payload || !Address.parse(message.address).equals(walletAddress)) {
            continue;
        }
        const payload = Cell.fromBoc(Buffer.from(message.payload, 'hex'))[0];
        const slice = payload.beginParse();
        if (slice.remainingBits < 32 || slice.loadUint(32) !== OperationType.JettonTransfer) {
            continue;
        }
        slice.skip(64);
        const amount = slice.loadCoins();
        const destination = slice.loadAddress();
        yield { index, amount, destination, payload };
    }
}

export function getGaslessRecipientAmount(messages: GaslessMessage[], walletAddress: Address, targetAddress: Address) {
    const transfers = [...readJettonTransfers(messages, walletAddress)].filter(({ destination }) => destination.equals(targetAddress));
    return transfers.length === 1 ? transfers[0].amount : undefined;
}

export function updateTargetAmount(args: {
    amount: bigint,
    messages: GaslessMessage[],
    relayerAddress: Address, targetAddress: Address,
    walletAddress: Address,
    owner: Address,
    adjustEstimateAmount: bigint,
    isTestnet: boolean
}): GaslessMessage[] {
    const { messages, relayerAddress, targetAddress, isTestnet, walletAddress, owner, amount } = args;

    const transfers = [...readJettonTransfers(messages, walletAddress)];
    const feeMessages = transfers.filter(({ destination }) => destination.equals(relayerAddress));
    const recipientMessages = transfers.filter(({ destination }) => destination.equals(targetAddress));
    if (feeMessages.length === 0 || recipientMessages.length !== 1 || relayerAddress.equals(targetAddress)) {
        return messages;
    }
    const [targetMessage] = recipientMessages;

    const queryCache = queryClient.getQueryCache();
    const ownerStr = owner.toString({ testOnly: isTestnet });
    const hintsKey = Queries.HintsFull(ownerStr);
    const hintsFull = getQueryData<HintsFull | null>(queryCache, hintsKey);
    const walletHintIndex = hintsFull?.addressesIndex?.[walletAddress.toString({ testOnly: isTestnet })] ?? null;
    const walletHint = walletHintIndex !== null ? hintsFull?.hints[walletHintIndex] : null;

    const targetAmount = targetMessage.amount;
    let newTargetAmount = targetAmount > amount ? amount : targetAmount;
    if (walletHint?.balance) {
        const fee = feeMessages.reduce((total, feeMessage) => total + feeMessage.amount, 0n);
        const available = BigInt(walletHint.balance) - fee;
        if (available <= 0n) {
            throw Error('Insufficient balance for gasless transfer');
        }
        // Restore the unit removed for estimation only when the balance can cover it.
        if (amount - targetAmount === args.adjustEstimateAmount) {
            newTargetAmount = amount;
        }
        if (newTargetAmount > available) {
            newTargetAmount = available;
        }
    }
    if (newTargetAmount === targetAmount) {
        return messages;
    }

    const prevPayload = targetMessage.payload.beginParse();
    const op = prevPayload.loadUint(32);
    const queryId = prevPayload.loadUintBig(64);
    prevPayload.loadCoins();
    const payload = beginCell()
        .storeUint(op, 32)
        .storeUint(queryId, 64)
        .storeCoins(newTargetAmount)
        .storeSlice(prevPayload)
        .endCell()
        .toBoc({ idx: false })
        .toString('hex');
    const newTargetMessage = { ...messages[targetMessage.index], payload };

    return messages.map((m, i) => i === targetMessage.index ? newTargetMessage : m);
}
