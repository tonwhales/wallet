import { sha256_sync } from '@ton/crypto';
import { storage } from '../../storage/storage';
import { PaymentJournal } from './paymentJournal';
import bs58 from 'bs58';
import type { BlockhashWithExpiryBlockHeight, Message, MessageV0 } from '@solana/web3.js';

export function messageIntent(message: Message | MessageV0) {
    return [message.header, message.staticAccountKeys.map(k => k.toBase58()),
        message.compiledInstructions.map(ix => [ix.programIdIndex, ix.accountKeyIndexes, Buffer.from(ix.data).toString('base64')]),
        message.addressTableLookups];
}

export function guardPayment(owner: string, testnet: boolean, fields: unknown[], mint?: string) {
    const journal = new PaymentJournal(storage, owner, testnet);
    const intent = sha256_sync(Buffer.from(JSON.stringify(fields))).toString('hex');
    journal.check(intent);
    const dispatch = (signature: Uint8Array | null, expiry: BlockhashWithExpiryBlockHeight, broadcast: () => Promise<string>) => {
        if (!signature || signature.length !== 64 || !signature.some(Boolean)) throw Error('Missing transaction signature');
        return journal.dispatch({
            intent, signature: bs58.encode(signature), ...expiry, mint,
            time: Math.floor(Date.now() / 1000), state: 'checking'
        }, broadcast);
    };
    return { dispatch, check: () => journal.check(intent) };
}
