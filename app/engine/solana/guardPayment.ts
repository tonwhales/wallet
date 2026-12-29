import { sha256_sync } from '@ton/crypto';
import { storage } from '../../storage/storage';
import { PaymentJournal } from './paymentJournal';
import { Attempt, broadcastWithProof } from './preflight';
import bs58 from 'bs58';
import type { BlockhashWithExpiryBlockHeight, Message, MessageV0 } from '@solana/web3.js';

export function messageIntent(message: Message | MessageV0) {
    return [message.header, message.staticAccountKeys.map(k => k.toBase58()),
        message.compiledInstructions.map(ix => [ix.programIdIndex, ix.accountKeyIndexes, Buffer.from(ix.data).toString('base64')]),
        message.addressTableLookups];
}

export function guardPayment(owner: string, testnet: boolean, fields: unknown[], mint?: string, legacyFields: unknown[][] = []) {
    const journal = new PaymentJournal(storage, owner, testnet);
    const hash = (values: unknown[]) => sha256_sync(Buffer.from(JSON.stringify(values))).toString('hex');
    const intent = hash(fields);
    const legacy = legacyFields.map(hash);
    const check = () => journal.check(intent, legacy);
    check();
    const dispatch = (signature: Uint8Array | null, expiry: BlockhashWithExpiryBlockHeight, encodedTx: string, broadcast: (attempt: Attempt) => Promise<string>) => {
        if (!signature || signature.length !== 64 || !signature.some(Boolean)) throw Error('Missing transaction signature');
        return journal.dispatch({
            intent, signature: bs58.encode(signature), ...expiry, mint,
            time: Math.floor(Date.now() / 1000), state: 'checking'
        }, () => broadcastWithProof(encodedTx, broadcast), legacy);
    };
    return { dispatch, check };
}
