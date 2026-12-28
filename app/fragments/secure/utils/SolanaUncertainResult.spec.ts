jest.mock('../../../storage/storage', () => {
    const data = new Map<string, string>();
    return { storage: { getString: (key: string) => data.get(key), set: (key: string, value: string) => data.set(key, value), clearAll: () => data.clear() } };
});
beforeEach(() => require('../../../storage/storage').storage.clearAll());

import * as parser from '../../../utils/solana/parseInstructions';
import bs58 from 'bs58';
import { Keypair, PublicKey, SystemProgram, Transaction, TransactionMessage, VersionedTransaction } from '@solana/web3.js';

import { SolanaSubmission } from '../transfer/transferCompletion';
import { signAndSendSolanaTransaction, signAndSendSolanaVersionedTransaction } from './signAndSendSolanaTransaction';

jest.mock('../../../engine/state/pending', () => ({ PendingTransactionStatus: { Pending: 'pending' } }));
jest.mock('../../../i18n/t', () => ({ t: (key: string) => key }));
jest.mock('../../../storage', () => ({ saveErrorLog: jest.fn() }));
jest.mock('../../../utils/log', () => ({ warn: jest.fn() }));

// Deterministic local fixtures. There is no network transport.
const signer = Keypair.fromSeed(new Uint8Array(32).fill(1));
const target = Keypair.fromSeed(new Uint8Array(32).fill(2)).publicKey;
const blockhash = new PublicKey(new Uint8Array(32).fill(3)).toBase58();

jest.mock('teslabot', () => ({ ...jest.requireActual('teslabot'), delay: jest.fn().mockResolvedValue(undefined) }));
import { signAndSendSolanaOrder } from './signAndSendSolanaOrder';


afterEach(() => { jest.restoreAllMocks(); });

describe.each(['order', 'legacy', 'versioned'])('%s', type => {
    const cases = ['lost reply', 'fresh retry', 'short signature', 'invalid signature'];

    it.each(cases)('protects against %s', async mode => {
        const instruction = SystemProgram.transfer({ fromPubkey: signer.publicKey, toPubkey: target, lamports: 100 });
        const legacy = new Transaction({ feePayer: signer.publicKey, recentBlockhash: blockhash }).add(instruction);
        const versioned = new VersionedTransaction(new TransactionMessage({
            payerKey: signer.publicKey, recentBlockhash: blockhash, instructions: [instruction]
        }).compileToV0Message());
        const reply = jest.fn();
        const submission = new SolanaSubmission(reply);
        const authenticate = jest.fn(async () => ({ keyPair: signer }));
        let attempt = 0;
        const payloads = new Set<string>();
        const client = {
            getLatestBlockhash: jest.fn(async () => ({
                blockhash: new PublicKey(new Uint8Array(32).fill(++attempt + 6)).toBase58(), lastValidBlockHeight: 100
            })),
            sendEncodedTransaction: jest.fn(async (data: string) => {
                payloads.add(data);
                if (mode === 'lost reply' || (mode === 'fresh retry' && attempt === 1)) throw Error('connection timed out');
                if (mode === 'short signature') return '1';
                if (mode === 'invalid signature') return '!bad!';
                const tx = VersionedTransaction.deserialize(Buffer.from(data, 'base64'));
                return bs58.encode(tx.signatures[0]);
            })
        };
        const options = { solanaClients: { client, publicClient: client }, theme: {}, authContext: { authenticate } };
        const send = async () => {
            if (type === 'order') return signAndSendSolanaOrder({
                ...options, sender: signer.publicKey.toBase58(),
                order: { type: 'solana', target: target.toBase58(), amount: 100n, comment: null }
            } as unknown as Parameters<typeof signAndSendSolanaOrder>[0]);
            if (type === 'legacy') return signAndSendSolanaTransaction({ ...options, transaction: legacy } as unknown as Parameters<typeof signAndSendSolanaTransaction>[0]);
            return signAndSendSolanaVersionedTransaction({ ...options, transaction: versioned } as unknown as Parameters<typeof signAndSendSolanaVersionedTransaction>[0]);
        };
        // Exercise the caller's retry path after every response to a transmitted payment was lost.
        await expect(submission.submit(send)).rejects.toMatchObject({ payment: { state: 'checking' } });
        expect(client.sendEncodedTransaction).toHaveBeenCalled();
        expect(payloads.size).toBe(1);
        if (mode === 'fresh retry') {
            await expect(submission.submit(send)).resolves.toBeUndefined();
            const fresh = new SolanaSubmission();
            await expect(fresh.submit(send)).rejects.toMatchObject({ payment: { state: 'checking' } });
            expect(payloads.size).toBe(1);
        }
        submission.close();
        // An unknown RPC outcome must never be reported as user cancellation or a bogus success.
        expect(reply.mock.calls).toEqual([[false, null, true]]);
    });
});
