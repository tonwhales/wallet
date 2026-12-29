import { guardPayment, messageIntent, usesDurableNonce } from '../../../engine/solana/guardPayment';
import { bs58 } from '@coral-xyz/anchor/dist/cjs/utils/bytes';
import {
    type BlockhashWithExpiryBlockHeight,
    Keypair,
    SendTransactionError,
    type Transaction,
    type VersionedTransaction
} from '@solana/web3.js';
import nacl from 'tweetnacl';
import { AuthWalletKeysType } from '../../../components/secure/AuthWalletKeys';
import { SolanaClient } from '../../../engine/hooks/solana/useSolanaClient';
import { PendingSolanaTransaction, PendingTransactionStatus } from '../../../engine/state/pending';
import { ThemeType } from '../../../engine/state/theme';
import { t } from '../../../i18n/t';
import { saveErrorLog } from '../../../storage';
import { parseTransactionInstructions } from '../../../utils/solana/parseInstructions';
import { SendSolanaTransactionError } from './mapSolanaError';
import { mapSolanaError } from './mapSolanaError';
import { failableSolanaBackoff } from './signAndSendSolanaOrder';

const cosignedExpiryMargin = 150;

async function logSolanaError(error: unknown, client: SolanaClient, context: string) {
    let logs: string[] | undefined;
    if (error instanceof SendTransactionError) {
        try {
            logs = await error.getLogs(client);
        } catch {
            // ignore getLogs errors
        }
    }

    const errorMessage = error instanceof Error ? error.message : String(error);
    const errorStack = error instanceof Error ? error.stack : undefined;

    saveErrorLog({
        message: errorMessage,
        stack: errorStack,
        url: 'signAndSendSolanaVersionedTransaction',
        additionalData: {
            context,
            logs
        }
    });
}

type SignAndSendSolanaTransactionParams = {
    solanaClients: {
        isTestnet?: boolean,
        client: SolanaClient,
        publicClient: SolanaClient
    },
    theme: ThemeType,
    authContext: AuthWalletKeysType,
    transaction: Transaction
}

type SignAndSendSolanaVersionedTransactionParams = {
    solanaClients: {
        isTestnet?: boolean,
        client: SolanaClient,
        publicClient: SolanaClient
    },
    theme: ThemeType,
    authContext: AuthWalletKeysType,
    transaction: VersionedTransaction
}

function getInstructionsFromVersionedTransaction(transaction: VersionedTransaction): ReturnType<typeof parseTransactionInstructions> {
    const message = transaction.message;
    const instructions = message.compiledInstructions.map((ix) => {
        const programId = message.staticAccountKeys[ix.programIdIndex];
        const keys = ix.accountKeyIndexes.map((idx) => ({
            pubkey: message.staticAccountKeys[idx],
            isSigner: message.isAccountSigner(idx),
            isWritable: message.isAccountWritable(idx)
        }));
        return {
            programId,
            keys,
            data: Buffer.from(ix.data)
        };
    });
    return parseTransactionInstructions(instructions);
}

export async function signAndSendSolanaTransaction({ solanaClients, theme, authContext, transaction }: SignAndSendSolanaTransactionParams): Promise<PendingSolanaTransaction & { base58Signature: string }> {
    const { client, publicClient } = solanaClients;

    const walletKeys = await authContext.authenticate({ backgroundColor: theme.surfaceOnBg });
    const keyPair = Keypair.fromSecretKey(new Uint8Array(walletKeys.keyPair.secretKey));

    let lastBlockHash: BlockhashWithExpiryBlockHeight;
    try {
        lastBlockHash = await failableSolanaBackoff('getLatestBlockhash', () => client.getLatestBlockhash());
    } catch (error) {
        const mappedError = await mapSolanaError(error, client);
        if (mappedError instanceof SendSolanaTransactionError && mappedError.isNetworkError) {
            try {
                lastBlockHash = await failableSolanaBackoff('getLatestBlockhash', () => publicClient.getLatestBlockhash());
            } catch (error) {
                throw await mapSolanaError(error, publicClient);
            }
        } else {
            throw mappedError;
        }
    }

    transaction.recentBlockhash = lastBlockHash.blockhash;
    const guard = await guardPayment(keyPair.publicKey.toBase58(), solanaClients, messageIntent(transaction.compileMessage()));

    // 
    // Sign and send
    //
    guard.check();
    try {
        transaction.sign(keyPair);
    } catch {
        throw new SendSolanaTransactionError(t('transfer.solana.error.signingFailed'));
    }

    // Prepare history before dispatch so a parser error cannot mask a successful send.
    const instructions = parseTransactionInstructions(transaction.instructions);
    const encodedTx = transaction.serialize().toString('base64');
    const signature = await guard.dispatch(transaction.signature, lastBlockHash, encodedTx, async attempt => {
        try {
            return await failableSolanaBackoff('sendEncodedTransaction', () => attempt(() => client.sendEncodedTransaction(encodedTx)));
        } catch (error) {
            const mappedError = await mapSolanaError(error, client);
            if (mappedError instanceof SendSolanaTransactionError && mappedError.isNetworkError) {
                try {
                    return await failableSolanaBackoff('sendEncodedTransaction', () => attempt(() => publicClient.sendEncodedTransaction(encodedTx)));
                } catch (error) {
                    throw await mapSolanaError(error, publicClient);
                }
            } else {
                throw mappedError;
            }
        }
    });

    const base58Signature = signature;
    const base64Signature = bs58.decode(base58Signature).toString('base64');

    return {
        type: 'instructions',
        id: base64Signature,
        base58Signature,
        time: Math.floor(Date.now() / 1000),
        status: PendingTransactionStatus.Pending,
        lastBlockHash,
        instructions
    };
}

export async function signAndSendSolanaVersionedTransaction({
    solanaClients,
    theme,
    authContext,
    transaction
}: SignAndSendSolanaVersionedTransactionParams): Promise<PendingSolanaTransaction & { base58Signature: string }> {
    const { client, publicClient } = solanaClients;

    const walletKeys = await authContext.authenticate({ backgroundColor: theme.surfaceOnBg });
    const keyPair = Keypair.fromSecretKey(new Uint8Array(walletKeys.keyPair.secretKey));

    const guard = await guardPayment(keyPair.publicKey.toBase58(), solanaClients, messageIntent(transaction.message));
    const isCosigned = transaction.message.header.numRequiredSignatures > 1;

    let lastBlockHash: BlockhashWithExpiryBlockHeight;
    if (isCosigned && usesDurableNonce(transaction.message)) {
        lastBlockHash = { blockhash: transaction.message.recentBlockhash, lastValidBlockHeight: 0 };
    } else {
        try {
            lastBlockHash = await failableSolanaBackoff('getLatestBlockhash', () => client.getLatestBlockhash());
        } catch (error) {
            await logSolanaError(error, client, 'getLatestBlockhash:primary');
            const mappedError = await mapSolanaError(error, client);
            if (mappedError instanceof SendSolanaTransactionError && mappedError.isNetworkError) {
                try {
                    lastBlockHash = await failableSolanaBackoff('getLatestBlockhash', () => publicClient.getLatestBlockhash());
                } catch (error) {
                    await logSolanaError(error, publicClient, 'getLatestBlockhash:fallback');
                    throw await mapSolanaError(error, publicClient);
                }
            } else {
                throw mappedError;
            }
        }
        if (isCosigned) {
            // Replacing the blockhash would invalidate the other signatures. It was issued before this
            // one, so it expires no later. The margin covers a node that lags behind the cosigner's.
            lastBlockHash = {
                blockhash: transaction.message.recentBlockhash,
                lastValidBlockHeight: lastBlockHash.lastValidBlockHeight + cosignedExpiryMargin
            };
        } else {
            transaction.message.recentBlockhash = lastBlockHash.blockhash;
        }
    }

    guard.check();
    try {
        const messageBytes = new Uint8Array(transaction.message.serialize());
        const signature = nacl.sign.detached(messageBytes, new Uint8Array(keyPair.secretKey));
        transaction.addSignature(keyPair.publicKey, signature);
    } catch (error) {
        await logSolanaError(error, client, 'sign');
        throw new SendSolanaTransactionError(t('transfer.solana.error.signingFailed'));
    }

    const serializedTx = transaction.serialize();

    // Prepare history before dispatch so a parser error cannot mask a successful send.
    const instructions = getInstructionsFromVersionedTransaction(transaction);
    const encodedTx = Buffer.from(serializedTx as Uint8Array).toString('base64');
    const signature = await guard.dispatch(transaction.signatures[0], lastBlockHash, encodedTx, async attempt => {
        try {
            return await failableSolanaBackoff('sendEncodedTransaction', () => attempt(() => client.sendEncodedTransaction(encodedTx)));
        } catch (error) {
            await logSolanaError(error, client, 'sendEncodedTransaction:primary');
            const mappedError = await mapSolanaError(error, client);
            if (mappedError instanceof SendSolanaTransactionError && mappedError.isNetworkError) {
                try {
                    return await failableSolanaBackoff('sendEncodedTransaction', () => attempt(() => publicClient.sendEncodedTransaction(encodedTx)));
                } catch (error) {
                    await logSolanaError(error, publicClient, 'sendEncodedTransaction:fallback');
                    throw await mapSolanaError(error, publicClient);
                }
            } else {
                throw mappedError;
            }
        }
    });

    const base58Signature = signature;
    const base64Signature = bs58.decode(base58Signature).toString('base64');

    return {
        type: 'instructions',
        id: base64Signature,
        base58Signature,
        time: Math.floor(Date.now() / 1000),
        status: PendingTransactionStatus.Pending,
        lastBlockHash,
        instructions
    };
}
