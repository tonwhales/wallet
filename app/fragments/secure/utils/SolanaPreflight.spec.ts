jest.mock('../../../storage/storage', () => {
    const data = new Map<string, string>();
    return { storage: { getString: (key: string) => data.get(key), set: (key: string, value: string) => data.set(key, value), clearAll: () => data.clear() } };
});
jest.mock('../../../engine/state/pending', () => ({ PendingTransactionStatus: { Pending: 'pending' } }));
jest.mock('../../../i18n/t', () => ({ t: (key: string) => key }));
jest.mock('../../../storage', () => ({ saveErrorLog: jest.fn() }));
jest.mock('../../../utils/log', () => ({ warn: jest.fn() }));
jest.mock('teslabot', () => ({ ...jest.requireActual('teslabot'), delay: jest.fn().mockResolvedValue(undefined) }));

import bs58 from 'bs58';
import { Connection, Keypair, PublicKey, SystemProgram, Transaction, TransactionMessage, VersionedTransaction } from '@solana/web3.js';
import { PaymentJournal, UncertainPayment } from '../../../engine/solana/paymentJournal';
import { solanaFetch } from '../../../engine/solana/preflight';
import { storage } from '../../../storage/storage';
import { signAndSendSolanaOrder } from './signAndSendSolanaOrder';
import { signAndSendSolanaTransaction, signAndSendSolanaVersionedTransaction } from './signAndSendSolanaTransaction';

// Real Connection and error classes. Only the HTTP transport is replaced, and nothing leaves the process.
const signer = Keypair.fromSeed(new Uint8Array(32).fill(1));
const target = Keypair.fromSeed(new Uint8Array(32).fill(2)).publicKey;
const cosigner = Keypair.fromSeed(new Uint8Array(32).fill(5));
const hash = (i: number) => new PublicKey(new Uint8Array(32).fill(i)).toBase58();
const owner = signer.publicKey.toBase58();

type Reply = (tx: string) => { status?: number, error?: unknown, result?: unknown, raw?: string };
const rpcError = (message: string, code = -32002, logs: string[] | null = []): Reply =>
    () => ({ error: { code, message, data: code === -32002 ? { err: {}, logs } : undefined } });
const simulation = (reason: string, logs?: string[]) => rpcError('Transaction simulation failed: ' + reason, -32002, logs);
const ok: Reply = tx => ({ result: bs58.encode(VersionedTransaction.deserialize(new Uint8Array(Buffer.from(tx, 'base64'))).signatures[0]) });
const lost: Reply = () => { throw Error('Network request failed'); };
const timeout: Reply = () => { throw Error('connection timed out'); };

const transfer = 'Program 11111111111111111111111111111111 ';
const overBalance = simulation('Error processing Instruction 0: custom program error: 0x1', [
    transfer + 'invoke [1]', 'Transfer: insufficient lamports 5, need 100', transfer + 'failed: custom program error: 0x1'
]);
const noBlockhash = simulation('Blockhash not found');
const programError = simulation('Error processing Instruction 0: custom program error: 0x1771', ['Program failed: custom program error: 0x1771']);
const noFee = simulation('Insufficient funds for fee');

let blockhashes = 0;
let sent: { url: string, tx: string }[] = [];
const originalFetch = globalThis.fetch;

// The last reply of each list repeats.
function serve(primary: Reply[], fallback: Reply[] = [ok]) {
    sent = [];
    const queues: Record<string, Reply[]> = { 'https://primary.invalid/': [...primary], 'https://fallback.invalid/': [...fallback] };
    globalThis.fetch = (async (input: unknown, init: { body: string }) => {
        const url = new URL(String(input)).href;
        const { id, method, params } = JSON.parse(init.body);
        const respond = (body: object, status = 200) => new Response(JSON.stringify({ jsonrpc: '2.0', id, ...body }), { status });
        if (method === 'getLatestBlockhash') {
            return respond({ result: { context: { slot: 1 }, value: { blockhash: hash(++blockhashes + 10), lastValidBlockHeight: 100 } } });
        }
        if (method !== 'sendTransaction') return respond({ error: { code: -32601, message: 'Method not found' } });
        const queue = queues[url];
        sent.push({ url, tx: params[0] });
        const { status, raw, ...body } = (queue.length > 1 ? queue.shift()! : queue[0])(params[0]);
        return raw === undefined ? respond(body, status) : new Response(raw, { status });
    }) as unknown as typeof fetch;
}

beforeEach(() => {
    storage.clearAll();
    blockhashes = 0;
    jest.spyOn(console, 'error').mockImplementation(() => { });
});
afterEach(() => {
    globalThis.fetch = originalFetch;
    jest.restoreAllMocks();
});

function sender(type: string) {
    const instruction = SystemProgram.transfer({ fromPubkey: signer.publicKey, toPubkey: target, lamports: 100 });
    const compile = (payerKey: PublicKey) => new VersionedTransaction(new TransactionMessage({
        payerKey, recentBlockhash: hash(9), instructions: [instruction]
    }).compileToV0Message());
    const legacy = new Transaction({ feePayer: signer.publicKey, recentBlockhash: hash(9) }).add(instruction);
    const versioned = compile(signer.publicKey);
    const cosigned = compile(cosigner.publicKey);
    cosigned.sign([cosigner]);
    const authenticate = jest.fn(async () => ({ keyPair: signer }));
    const options = {
        solanaClients: {
            client: new Connection('https://primary.invalid', { fetch: solanaFetch }),
            publicClient: new Connection('https://fallback.invalid', { fetch: solanaFetch })
        },
        theme: {}, authContext: { authenticate }
    };
    const order = { type: 'solana', target: target.toBase58(), amount: 100n, comment: null };
    const send = async (): Promise<unknown> => {
        if (type === 'order') return signAndSendSolanaOrder({ ...options, sender: owner, order } as any);
        if (type === 'legacy') return signAndSendSolanaTransaction({ ...options, transaction: legacy } as any);
        return signAndSendSolanaVersionedTransaction({ ...options, transaction: type === 'versioned' ? versioned : cosigned } as any);
    };
    return { send, authenticate };
}

const journal = () => new PaymentJournal(storage, owner, false).read();

// Existing retry policy: an order stops at the first terminal error, a dApp transaction makes all five attempts.
describe.each(['order', 'legacy', 'versioned', 'co-signed'])('%s', type => {
    const count = (order: number, dapp: number) => type === 'order' ? order : dapp;
    it.each([
        ['amount over balance', [overBalance], [ok], count(1, 5),
            // The order path maps its error twice, and the second pass matches the program log.
            type === 'order' ? 'transfer.solana.error.customProgramError' : 'transfer.solana.error.insufficientLamportsWithAmount'],
        ['a program error', [programError], [ok], count(1, 5), 'transfer.solana.error.customProgramError'],
        ['no SOL for the fee', [noFee], [ok], count(1, 5), 'transfer.solana.error.insufficientFundsForFee'],
        ['blockhash not found everywhere', [noBlockhash], [noBlockhash], 10, 'transfer.solana.error.blockhashExpired'],
        ['blockhash not found, then a program error', [noBlockhash, programError], [ok], count(2, 5), 'transfer.solana.error.customProgramError']
    ])('unlocks after %s', async (_, primary, fallback, attempts, message) => {
        const { send, authenticate } = sender(type);
        serve(primary, fallback);
        await expect(send()).rejects.toMatchObject({ name: 'SendSolanaTransactionError', message: expect.stringContaining(message) });
        expect(sent).toHaveLength(attempts);
        expect(new Set(sent.map(s => s.tx)).size).toBe(1);
        expect(journal()).toEqual([]);

        serve([ok]);
        await expect(send()).resolves.toMatchObject({ status: 'pending' });
        expect(sent).toHaveLength(1);
        expect(authenticate).toHaveBeenCalledTimes(2);
    });

    const cases: [string, Reply[], Reply[], number][] = [
        ['a rejection, then a timeout', [noBlockhash, timeout], [timeout], 10],
        ['a timeout, then a rejection', [timeout, overBalance], [ok], count(2, 5)],
        ['a lost reply, then a rejection', [lost, programError], [ok], count(2, 5)],
        ['a primary rejection, then a fallback timeout', [noBlockhash], [timeout], 10],
        ['a primary timeout, then a fallback rejection', [timeout], [noBlockhash], 10],
        ['a generic RPC error', [rpcError('Internal error', -32603)], [ok], 5],
        ['an unhealthy node', [rpcError('Node is behind by 42 slots', -32005)], [ok], 5],
        ['rejection wording without the simulation prefix', [rpcError('Insufficient funds for fee')], [ok], count(1, 5)],
        ['a program error without the simulation prefix', [rpcError('custom program error: 0x1')], [ok], 5],
        ['already processed', [simulation('This transaction has already been processed')], [ok], count(1, 5)],
        ['already processed after a rejection', [noBlockhash, simulation('This transaction has already been processed')], [ok], count(2, 5)],
        ['HTTP 500', [() => ({ status: 500 })], [ok], 5],
        ['a malformed reply', [() => ({ raw: '<html>' })], [ok], 5],
        ['a mismatched signature', [() => ({ result: bs58.encode(new Uint8Array(64).fill(7)) })], [ok], 1],
        ['a rejection after a hidden HTTP 429 retry', [() => ({ status: 429 }), overBalance], [ok], count(2, 6)]
    ];
    it.each(cases)('stays locked after %s', async (_, primary, fallback, attempts) => {
        const { send } = sender(type);
        serve(primary, fallback);
        await expect(send()).rejects.toBeInstanceOf(UncertainPayment);
        const reached = sent.length;
        expect(journal()).toMatchObject([{ state: 'checking' }]);

        serve([ok]);
        await expect(send()).rejects.toBeInstanceOf(UncertainPayment);
        expect(sent).toHaveLength(0);
        expect(reached).toBe(attempts);
    });
});

it('forgets a hidden 429 once that broadcast ends', async () => {
    const { send } = sender('co-signed');
    serve([() => ({ status: 429 }), ok]);
    await send();
    storage.clearAll();
    serve([overBalance]);
    await expect(send()).rejects.toMatchObject({ name: 'SendSolanaTransactionError' });
    expect(journal()).toEqual([]);
});

it('keeps the receipt of a landed co-signed payment when the same bytes are rejected later', async () => {
    const { send } = sender('co-signed');
    serve([ok]);
    await send();
    const [{ signature }] = journal();
    new PaymentJournal(storage, owner, false).resolve(signature, 'sent');
    serve([noBlockhash], [noBlockhash]);
    await expect(send()).rejects.toMatchObject({ name: 'SendSolanaTransactionError' });
    expect(journal()).toMatchObject([{ signature, state: 'sent' }]);
});
