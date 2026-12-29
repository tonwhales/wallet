import { sha256_sync } from '@ton/crypto';
import { storage } from '../../storage/storage';
import { PaymentJournal, resolvePayment, StatusClient, UncertainPayment } from './paymentJournal';
import { Attempt, broadcastWithProof } from './preflight';
import bs58 from 'bs58';
import { SystemProgram, type BlockhashWithExpiryBlockHeight, type Message, type MessageV0 } from '@solana/web3.js';

export function messageIntent(message: Message | MessageV0) {
    return [message.header, message.staticAccountKeys.map(k => k.toBase58()),
        message.compiledInstructions.map(ix => [ix.programIdIndex, ix.accountKeyIndexes, Buffer.from(ix.data).toString('base64')]),
        message.addressTableLookups];
}

const advanceNonceInstruction = 4;

// The runtime treats a transaction as a durable nonce one only by its first instruction.
export function usesDurableNonce(message: Message | MessageV0) {
    const first = message.compiledInstructions[0];
    if (!first || first.data.length < 4) return false;
    return !!message.staticAccountKeys[first.programIdIndex]?.equals(SystemProgram.programId)
        && Buffer.from(first.data).readUInt32LE(0) === advanceNonceInstruction;
}

type PaymentClients = { isTestnet?: boolean, client: StatusClient, publicClient: StatusClient };

const releaseTimeout = 8000;

async function settle(owner: string, { payment }: UncertainPayment, clients: PaymentClients) {
    let timer: ReturnType<typeof setTimeout>;
    const timeout = new Promise<'checking'>(resolve => { timer = setTimeout(() => resolve('checking'), releaseTimeout); });
    try {
        return await Promise.race([resolvePayment(owner, payment, clients.client, clients.publicClient), timeout]);
    } catch {
        // Inaccessible history is not proof of failure.
        return 'checking';
    } finally {
        clearTimeout(timer!);
    }
}

async function releaseSettled(owner: string, journal: PaymentJournal, check: () => void, clients: PaymentClients) {
    while (true) {
        try {
            check();
            return;
        } catch (error) {
            if (!(error instanceof UncertainPayment)) throw error;
            const state = await settle(owner, error, clients);
            if (state === 'checking') throw error;
            journal.resolve(error.payment.signature, state);
            // The earlier payment did land, so this retry would pay twice.
            if (state === 'sent') throw error;
        }
    }
}

export async function guardPayment(owner: string, clients: PaymentClients, fields: unknown[], mint?: string, legacyFields: unknown[][] = []) {
    const journal = new PaymentJournal(storage, owner, !!clients.isTestnet);
    const hash = (values: unknown[]) => sha256_sync(Buffer.from(JSON.stringify(values))).toString('hex');
    const intent = hash(fields);
    const legacy = legacyFields.map(hash);
    const check = () => journal.check(intent, legacy);
    await releaseSettled(owner, journal, check, clients);
    const dispatch = (signature: Uint8Array | null, expiry: BlockhashWithExpiryBlockHeight, encodedTx: string, broadcast: (attempt: Attempt) => Promise<string>) => {
        if (!signature || signature.length !== 64 || !signature.some(Boolean)) throw Error('Missing transaction signature');
        return journal.dispatch({
            intent, signature: bs58.encode(signature), ...expiry, mint,
            time: Math.floor(Date.now() / 1000), state: 'checking'
        }, () => broadcastWithProof(encodedTx, broadcast), legacy);
    };
    return { dispatch, check };
}
