import { guardPayment } from '../../../engine/solana/guardPayment';
import { SolanaOrder } from "../ops/Order";
import { SolanaClient } from "../../../engine/hooks/solana/useSolanaClient";
import { AuthWalletKeysType } from "../../../components/secure/AuthWalletKeys";
import { ThemeType } from "../../../engine/state/theme";
import { Keypair, PublicKey } from "@solana/web3.js";
import { PendingSolanaTransaction, PendingTransactionStatus } from "../../../engine/state/pending";
import { createBackoffFailaible } from "../../../utils/time";
import { t } from "../../../i18n/t";
import { mapSolanaError, SendSolanaTransactionError } from "./mapSolanaError";
import { buildSolanaTransaction } from "./buildSolanaTransaction";

export type SendSolanaOrderParams = {
    sender: string,
    solanaClients: {
        isTestnet?: boolean,
        client: SolanaClient,
        publicClient: SolanaClient
    },
    theme: ThemeType,
    authContext: AuthWalletKeysType,
    order: SolanaOrder,
    isCurrent?: () => boolean
}

export const failableSolanaBackoff = createBackoffFailaible({
    logErrors: true,
    minDelay: 1500,
    maxDelay: 3000,
    maxFailureCount: 5,
    failTrigger: (e: any) => {
        if (e instanceof SendSolanaTransactionError && !e.isNetworkError) {
            return true;
        }
        return false;
    }
});

export async function signAndSendSolanaOrder({ solanaClients, theme, authContext, order, sender, isCurrent }: SendSolanaOrderParams): Promise<PendingSolanaTransaction> {
    const { client, publicClient } = solanaClients;
    const prefix = [order.target, order.amount.toString(), order.token?.mint];
    const memo = order.comment || null;
    const refs = order.reference?.length ? order.reference : null;
    // Older journals hashed empty strings and arrays separately. Only the hash survives.
    const legacy = [];
    if (!memo) legacy.push([...prefix, '', refs]);
    if (!refs) legacy.push([...prefix, memo, []]);
    if (!memo && !refs) legacy.push([...prefix, '', []]);
    const guard = await guardPayment(sender, solanaClients, [...prefix, memo, refs], order.token?.mint, legacy);
    if (isCurrent?.() === false) throw new Error('Transfer screen was closed');
    const recipient = new PublicKey(order.target);

    const walletKeys = await authContext.authenticate({ backgroundColor: theme.surfaceOnBg });
    const keyPair = Keypair.fromSecretKey(new Uint8Array(walletKeys.keyPair.secretKey));

    const { transaction, lastBlockHash, isATA, recipientAddress } = await buildSolanaTransaction({
        order,
        sender,
        solanaClients,
        keyPair // Pass keyPair to create ATAs on-chain
    });

    // 
    // Sign and send
    //
    guard.check();
    try {
        transaction.sign(keyPair);
    } catch {
        throw new SendSolanaTransactionError(t('transfer.solana.error.signingFailed'));
    }

    const recipientAddressString = recipient.toString();
    const _recipientAddressString = recipientAddressString.slice(0, 4) + '...' + recipientAddressString.slice(-4);

    const encodedTx = transaction.serialize().toString('base64');
    const signature = await guard.dispatch(transaction.signature, lastBlockHash, encodedTx, async attempt => {
        try {
            return await failableSolanaBackoff('sendEncodedTransaction', async () => {
                try {
                    return await attempt(() => client.sendEncodedTransaction(encodedTx));
                } catch (error) {
                    throw await mapSolanaError(error, client);
                }
            });
        } catch (error) {
            const mappedError = await mapSolanaError(error, client);
            if (mappedError instanceof SendSolanaTransactionError && mappedError.isNetworkError) {
                try {
                    return await failableSolanaBackoff('sendEncodedTransactionPub', () => attempt(() => publicClient.sendEncodedTransaction(encodedTx)));
                } catch (error) {
                    throw await mapSolanaError(error, publicClient);
                }
            } else {
                throw mappedError;
            }
        }
    });

    return {
        type: 'tx',
        id: signature,
        time: Math.floor(Date.now() / 1000),
        status: PendingTransactionStatus.Pending,
        lastBlockHash,
        tx: {
            comment: order.comment,
            amount: order.amount,
            token: order.token,
            target: order.target,
            sender,
            tokenAccount: isATA ? recipientAddress?.toString() : undefined
        }
    };
}