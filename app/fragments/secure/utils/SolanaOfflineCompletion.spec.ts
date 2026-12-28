jest.mock('../../../storage/storage', () => {
    const data = new Map<string, string>();
    return { storage: { getString: (key: string) => data.get(key), set: (key: string, value: string) => data.set(key, value), clearAll: () => data.clear() } };
});
beforeEach(() => require('../../../storage/storage').storage.clearAll());

import * as parser from '../../../utils/solana/parseInstructions';
import bs58 from 'bs58';
import { Keypair, PublicKey, SystemProgram, Transaction, TransactionMessage, VersionedTransaction } from '@solana/web3.js';
import { paramsToTransfer } from '../transfer/solanaTransferParams';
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

describe.each(['message', 'transaction', 'versioned-transaction'] as const)('%s', type => {
    it.each(['late success', 'cancel auth', 'overlap', 'parse failure'])('%s', async mode => {
        const instruction = SystemProgram.transfer({ fromPubkey: signer.publicKey, toPubkey: target, lamports: 100 });
        const legacy = new Transaction({ feePayer: signer.publicKey, recentBlockhash: blockhash }).add(instruction);
        const versioned = new VersionedTransaction(new TransactionMessage({
            payerKey: signer.publicKey, recentBlockhash: blockhash, instructions: [instruction]
        }).compileToV0Message());
        const loaded = paramsToTransfer(type === 'message'
            ? { type, message: legacy.serializeMessage().toString('base64') }
            : { type, transaction: type === 'transaction'
                ? legacy.serialize({ requireAllSignatures: false }).toString('base64')
                : Buffer.from(versioned.serialize()).toString('base64') });
        if (!loaded || loaded.type === 'order') throw Error('Missing instruction preview');
        expect(loaded.instructions).toMatchObject([{ name: 'systemTransfer', args: { amount: '100' } }]);
        const reply = jest.fn();
        const submission = new SolanaSubmission(reply);
        const authenticate = jest.fn(async () => {
            if (mode === 'cancel auth') throw Error('cancelled');
            return { keyPair: signer };
        });
        let signature = '';
        const client = {
            getLatestBlockhash: jest.fn(async () => ({ blockhash, lastValidBlockHeight: 100 })),
            sendEncodedTransaction: jest.fn(async (data: string) => {
                const signed = VersionedTransaction.deserialize(Buffer.from(data, 'base64'));
                signature = Buffer.from(signed.signatures[0]).toString('base64');
                if (mode === 'late success') {
                    submission.close();
                    expect(reply).not.toHaveBeenCalled();
                }
                return bs58.encode(signed.signatures[0]);
            })
        };
        const options = { solanaClients: { client, publicClient: client }, theme: {}, authContext: { authenticate } };
        const send = () => loaded.type === 'instructions'
            ? signAndSendSolanaTransaction({ ...options, transaction: loaded.transaction } as unknown as Parameters<typeof signAndSendSolanaTransaction>[0])
            : signAndSendSolanaVersionedTransaction({ ...options, transaction: loaded.transaction } as unknown as Parameters<typeof signAndSendSolanaVersionedTransaction>[0]);
        if (mode === 'parse failure') {
            const parse = jest.spyOn(parser, 'parseTransactionInstructions').mockImplementationOnce(() => {
                throw Error('cannot prepare pending transaction');
            });
            try {
                await expect(submission.submit(send)).rejects.toThrow('cannot prepare pending transaction');
                expect(client.sendEncodedTransaction).not.toHaveBeenCalled();
                expect(reply).not.toHaveBeenCalled();
            } finally {
                parse.mockRestore();
            }
            return;
        }
        const pending = submission.submit(send);
        if (mode === 'cancel auth') {
            await expect(pending).rejects.toThrow('cancelled');
            submission.close();
            expect(reply.mock.calls).toEqual([[false, null]]);
            expect(client.getLatestBlockhash).not.toHaveBeenCalled();
            expect(client.sendEncodedTransaction).not.toHaveBeenCalled();
            return;
        }
        if (mode === 'overlap') await expect(submission.submit(send)).resolves.toBeUndefined();
        const result = await pending;
        submission.close();
        expect(authenticate).toHaveBeenCalledTimes(1);
        expect(client.sendEncodedTransaction).toHaveBeenCalledTimes(1);
        expect(Buffer.from(signature, 'base64')).toHaveLength(64);
        expect(result?.id).toBe(signature);
        expect(result?.base58Signature).toBe(bs58.encode(Buffer.from(signature, 'base64')));
        expect(reply.mock.calls).toEqual([[true, signature]]);
    });
});
