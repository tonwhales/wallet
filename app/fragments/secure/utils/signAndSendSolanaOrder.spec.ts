jest.mock('../../../storage/storage', () => {
    const data = new Map<string, string>();
    return { storage: { getString: (key: string) => data.get(key), set: (key: string, value: string) => data.set(key, value), clearAll: () => data.clear() } };
});
beforeEach(() => require('../../../storage/storage').storage.clearAll());

import { guardPayment } from '../../../engine/solana/guardPayment';
import bs58 from 'bs58';
import nacl from 'tweetnacl';
import { Keypair, PublicKey, SendTransactionError, SystemInstruction, SystemProgram, Transaction, TransactionMessage, VersionedTransaction } from '@solana/web3.js';
import { decodeTransferInstruction, getAssociatedTokenAddressSync, getOrCreateAssociatedTokenAccount } from '@solana/spl-token';
import type { Connection } from '@solana/web3.js';
import type { ThemeType } from '../../../engine/state/theme';
import { PendingTransactionStatus } from '../../../engine/state/pending';
import { buildSolanaTransaction } from './buildSolanaTransaction';
import { signAndSendSolanaOrder } from './signAndSendSolanaOrder';
import { signAndSendSolanaVersionedTransaction } from './signAndSendSolanaTransaction';
import { paramsToTransfer } from '../transfer/solanaTransferParams';

jest.mock('../../../engine/state/pending', () => ({ PendingTransactionStatus: { Pending: 'pending' } }));
jest.mock('../../../i18n/t', () => ({ t: (key: string) => key }));
jest.mock('../../../storage', () => ({ saveErrorLog: jest.fn() }));
jest.mock('../../../utils/log', () => ({ warn: jest.fn() }));
jest.mock('teslabot', () => ({ ...jest.requireActual('teslabot'), delay: jest.fn().mockResolvedValue(undefined) }));
jest.mock('@solana/spl-token', () => ({
    ...jest.requireActual('@solana/spl-token'),
    getOrCreateAssociatedTokenAccount: jest.fn()
}));

// Public deterministic fixtures used only for offline signing.
const signer = Keypair.fromSeed(new Uint8Array(32).fill(1));
const recipient = Keypair.fromSeed(new Uint8Array(32).fill(2)).publicKey;
const blockhash = { blockhash: new PublicKey(new Uint8Array(32).fill(3)).toBase58(), lastValidBlockHeight: 100 };
const mint = Keypair.fromSeed(new Uint8Array(32).fill(4)).publicKey;

const rejection = (reason: string) => new SendTransactionError({
    action: 'simulate', signature: '', transactionMessage: 'Transaction simulation failed: ' + reason, logs: []
});

function fixture() {
    const makeClient = () => ({
        getLatestBlockhash: jest.fn().mockResolvedValue(blockhash),
        getAccountInfo: jest.fn().mockResolvedValue(null),
        sendEncodedTransaction: jest.fn().mockImplementation(async (encoded: string) => bs58.encode(Transaction.from(Buffer.from(encoded, 'base64')).signature!))
    });
    const primary = makeClient();
    const fallback = makeClient();
    const authenticate = jest.fn().mockResolvedValue({
        keyPair: { secretKey: Buffer.from(signer.secretKey), publicKey: signer.publicKey.toBuffer() },
        mnemonics: []
    });
    const params: Parameters<typeof signAndSendSolanaOrder>[0] = {
        sender: signer.publicKey.toBase58(),
        solanaClients: {
            client: primary as unknown as Connection,
            publicClient: fallback as unknown as Connection
        },
        theme: { surfaceOnBg: '#ffffff' } as ThemeType,
        authContext: { authenticate, authenticateWithPasscode: jest.fn() },
        order: { type: 'solana', target: recipient.toBase58(), amount: 25_000_001n, comment: null }
    };
    return { params, primary, fallback, authenticate };
}

describe('Solana payment', () => {
    it('does not ask for authentication after the screen was left', async () => {
        const { params, primary, authenticate } = fixture();
        await expect(signAndSendSolanaOrder({ ...params, isCurrent: () => false })).rejects.toThrow();
        expect(authenticate).not.toHaveBeenCalled();
        expect(primary.sendEncodedTransaction).not.toHaveBeenCalled();
    });

    it('authenticates, signs and sends the expected SOL transfer exactly once', async () => {
        const { params, primary, fallback, authenticate } = fixture();
        const result = await signAndSendSolanaOrder(params);
        expect(authenticate).toHaveBeenCalledTimes(1);
        expect(primary.sendEncodedTransaction).toHaveBeenCalledTimes(1);
        expect(fallback.sendEncodedTransaction).not.toHaveBeenCalled();

        const tx = Transaction.from(Buffer.from(primary.sendEncodedTransaction.mock.calls[0][0], 'base64'));
        expect(tx.verifySignatures()).toBe(true);
        expect(tx.feePayer?.equals(signer.publicKey)).toBe(true);
        expect(tx.recentBlockhash).toBe(blockhash.blockhash);
        expect(tx.instructions).toHaveLength(1);
        const instruction = SystemInstruction.decodeTransfer(tx.instructions[0]);
        expect(instruction.fromPubkey.equals(signer.publicKey)).toBe(true);
        expect(instruction.toPubkey.equals(recipient)).toBe(true);
        expect(instruction.lamports).toBe(params.order.amount);
        expect(result).toMatchObject({
            status: PendingTransactionStatus.Pending,
            lastBlockHash: blockhash,
            tx: { amount: params.order.amount, sender: params.sender, target: params.order.target }
        });
    });

    it('never accesses RPC when the user cancels SPL transfer authentication', async () => {
        const { params, primary, fallback, authenticate } = fixture();
        params.order.token = { mint: mint.toBase58() };
        const cancelled = new Error('test authentication cancellation');
        authenticate.mockRejectedValueOnce(cancelled);
        await expect(signAndSendSolanaOrder(params)).rejects.toBe(cancelled);
        for (const client of [primary, fallback]) {
            expect(client.getLatestBlockhash).not.toHaveBeenCalled();
            expect(client.getAccountInfo).not.toHaveBeenCalled();
            expect(client.sendEncodedTransaction).not.toHaveBeenCalled();
        }
        expect(getOrCreateAssociatedTokenAccount).not.toHaveBeenCalled();
    });

    it('builds the SPL preview with the correct token accounts and base-unit amount', async () => {
        const { params, primary, fallback } = fixture();
        params.order.token = { mint: mint.toBase58(), decimals: 6 };
        const { transaction } = await buildSolanaTransaction(params);
        const decoded = decodeTransferInstruction(transaction.instructions[0]);
        expect(transaction.instructions).toHaveLength(1);
        expect(decoded.keys.source.pubkey.equals(getAssociatedTokenAddressSync(mint, signer.publicKey))).toBe(true);
        expect(decoded.keys.destination.pubkey.equals(getAssociatedTokenAddressSync(mint, recipient))).toBe(true);
        expect(decoded.keys.owner.pubkey.equals(signer.publicKey)).toBe(true);
        expect(decoded.data.amount).toBe(params.order.amount);
        expect(primary.sendEncodedTransaction).not.toHaveBeenCalled();
        expect(fallback.sendEncodedTransaction).not.toHaveBeenCalled();
        expect(getOrCreateAssociatedTokenAccount).not.toHaveBeenCalled();
    });

    it('retries the same signed bytes and reuses them on the fallback RPC', async () => {
        const { params, primary, fallback, authenticate } = fixture();
        primary.sendEncodedTransaction.mockRejectedValue(new Error('connection timed out'));
        const result = await signAndSendSolanaOrder(params);
        expect(authenticate).toHaveBeenCalledTimes(1);
        expect(primary.getLatestBlockhash).toHaveBeenCalledTimes(1);
        expect(primary.sendEncodedTransaction).toHaveBeenCalledTimes(5);
        expect(fallback.sendEncodedTransaction).toHaveBeenCalledTimes(1);
        const [submitted] = fallback.sendEncodedTransaction.mock.calls[0];
        expect(primary.sendEncodedTransaction.mock.calls.every(([encoded]) => encoded === submitted)).toBe(true);
        expect(result.id).toBe(bs58.encode(Transaction.from(Buffer.from(submitted, 'base64')).signature!));
    });

    it('does not unlock a lost first response when a later attempt rejects preflight', async () => {
        const { params, primary } = fixture();
        primary.sendEncodedTransaction.mockRejectedValueOnce(Error('connection timed out'))
            .mockRejectedValue(rejection('Insufficient funds for fee'));
        const { UncertainPayment } = require('../../../engine/solana/paymentJournal');
        await expect(signAndSendSolanaOrder(params)).rejects.toBeInstanceOf(UncertainPayment);
        expect(primary.sendEncodedTransaction).toHaveBeenCalledTimes(2);
        await expect(signAndSendSolanaOrder(params)).rejects.toBeInstanceOf(UncertainPayment);
        expect(primary.sendEncodedTransaction).toHaveBeenCalledTimes(2);
    });

    it.each([
        ['Insufficient funds for fee', 'transfer.solana.error.insufficientFundsForFee'],
        ['This transaction has already been processed', 'transfer.solana.error.duplicateTransaction']
    ])('stops broadcasting on a terminal RPC error (%s)', async (rpcError, errorKey) => {
        const { params, primary, fallback } = fixture();
        primary.sendEncodedTransaction.mockRejectedValue(rejection(rpcError));
        const result = signAndSendSolanaOrder(params);
        if (rpcError.includes('already been processed')) {
            await expect(result).rejects.toBeInstanceOf(require('../../../engine/solana/paymentJournal').UncertainPayment);
        } else {
            await expect(result).rejects.toMatchObject({ name: 'SendSolanaTransactionError', message: errorKey });
        }
        expect(primary.sendEncodedTransaction).toHaveBeenCalledTimes(1);
        expect(fallback.sendEncodedTransaction).not.toHaveBeenCalled();
    });
});

describe('Solana dApp transaction', () => {
    it('shows the received versioned transfer and preserves a co-signature on submission', async () => {
        const { params, primary, fallback } = fixture();
        const feePayer = Keypair.fromSeed(new Uint8Array(32).fill(5));
        const existingBlockhash = new PublicKey(new Uint8Array(32).fill(9)).toBase58();
        const versioned = new VersionedTransaction(new TransactionMessage({
            payerKey: feePayer.publicKey,
            recentBlockhash: existingBlockhash,
            instructions: [SystemProgram.transfer({
                fromPubkey: signer.publicKey, toPubkey: recipient, lamports: params.order.amount
            })]
        }).compileToV0Message());
        versioned.sign([feePayer]);
        const feePayerSignature = Buffer.from(versioned.signatures[0]);
        const loaded = paramsToTransfer({
            type: 'versioned-transaction',
            transaction: Buffer.from(versioned.serialize()).toString('base64')
        });
        if (loaded?.type !== 'versioned-instructions') {
            throw Error('Expected versioned transfer preview');
        }
        expect(loaded.instructions).toMatchObject([{
            name: 'systemTransfer',
            accounts: [{ pubkey: params.sender }, { pubkey: params.order.target }],
            args: { amount: params.order.amount.toString() }
        }]);
        primary.sendEncodedTransaction.mockImplementation(async (encoded: string) => {
            const submitted = VersionedTransaction.deserialize(new Uint8Array(Buffer.from(encoded, 'base64')));
            return bs58.encode(submitted.signatures[0]);
        });
        const pending = await signAndSendSolanaVersionedTransaction({ ...params, transaction: loaded.transaction });
        expect(primary.getLatestBlockhash).toHaveBeenCalledTimes(1);
        expect(fallback.getLatestBlockhash).not.toHaveBeenCalled();
        expect(primary.sendEncodedTransaction).toHaveBeenCalledTimes(1);
        const [encoded] = primary.sendEncodedTransaction.mock.calls[0];
        const submitted = VersionedTransaction.deserialize(new Uint8Array(Buffer.from(encoded, 'base64')));
        expect(submitted.message.recentBlockhash).toBe(existingBlockhash);
        expect(Buffer.from(submitted.signatures[0])).toEqual(feePayerSignature);
        const serialized = submitted.message.serialize();
        expect(nacl.sign.detached.verify(serialized, submitted.signatures[0], feePayer.publicKey.toBytes())).toBe(true);
        expect(nacl.sign.detached.verify(serialized, submitted.signatures[1], signer.publicKey.toBytes())).toBe(true);
        expect(pending).toMatchObject({
            type: 'instructions',
            status: PendingTransactionStatus.Pending,
            lastBlockHash: { blockhash: existingBlockhash },
            instructions: loaded.instructions
        });
    });

    it('rejects undecodable bytes at the preview entry point', () => {
        expect(paramsToTransfer({ type: 'transaction', transaction: 'AQID' })).toBeNull();
    });
});

describe.each(['SOL', 'SPL'])('%s order intent', asset => {
    const manual = { comment: '' };
    const link = { comment: null, reference: [] };
    const refs = [7, 8].map(i => new PublicKey(new Uint8Array(32).fill(i)));
    it.each([{ ...manual, reference: undefined }, link, { comment: '', reference: [] }, { comment: 'memo', reference: [] },
        { comment: '', reference: refs }])('honors a pending legacy intent %j', async ({ comment, reference }) => {
        const { params, primary, authenticate } = fixture();
        const token = asset === 'SPL' ? mint.toBase58() : undefined;
        if (token) params.order.token = { mint: token };
        const { target, amount } = params.order;
        const legacy = await guardPayment(params.sender, params.solanaClients, [target, amount.toString(), token, comment, reference], token);
        await expect(legacy.dispatch(new Uint8Array(64).fill(1), blockhash, 'legacy', async () => 'mismatch'))
            .rejects.toMatchObject({ payment: { state: 'checking' } });
        params.order.comment = comment || null;
        params.order.reference = reference?.length ? reference : null;
        await expect(signAndSendSolanaOrder(params)).rejects.toMatchObject({ payment: { state: 'checking' } });
        expect(authenticate).not.toHaveBeenCalled();
        expect(primary.sendEncodedTransaction).not.toHaveBeenCalled();
    });

    it.each([
        { name: 'manual to link', first: manual, retry: link, same: true },
        { name: 'link to manual', first: link, retry: manual, same: true },
        { name: 'memo only', first: manual, retry: { comment: null }, same: true },
        { name: 'references only', first: link, retry: { comment: null, reference: null }, same: true },
        { name: 'whitespace', first: manual, retry: { comment: ' ' }, same: false },
        { name: 'memo', first: { comment: 'a' }, retry: { comment: 'b' }, same: false },
        { name: 'reference order', first: { reference: refs }, retry: { reference: [...refs].reverse() }, same: false }
    ])('$name', async ({ first, retry, same }) => {
        const { params, primary, fallback, authenticate } = fixture();
        if (asset === 'SPL') {
            params.order.token = { mint: mint.toBase58() };
            jest.mocked(getOrCreateAssociatedTokenAccount).mockImplementation(async (_, __, token, owner) => ({
                address: getAssociatedTokenAddressSync(token, owner), mint: token, owner, amount: 0n,
                delegate: null, delegatedAmount: 0n, isInitialized: true, isFrozen: false, isNative: false,
                rentExemptReserve: null, closeAuthority: null, tlvData: Buffer.alloc(0)
            }));
        }
        primary.sendEncodedTransaction.mockResolvedValueOnce('mismatched');
        const checking = { payment: { state: 'checking' } };
        await expect(signAndSendSolanaOrder({ ...params, order: { ...params.order, ...first } })).rejects.toMatchObject(checking);
        primary.getLatestBlockhash.mockResolvedValue({ ...blockhash, blockhash: refs[0].toBase58() });
        const next = signAndSendSolanaOrder({ ...params, order: { ...params.order, ...retry } });
        if (same) await expect(next).rejects.toMatchObject(checking);
        else await expect(next).resolves.toMatchObject({ type: 'tx' });
        expect(authenticate).toHaveBeenCalledTimes(same ? 1 : 2);
        expect(primary.sendEncodedTransaction).toHaveBeenCalledTimes(same ? 1 : 2);
        expect(fallback.sendEncodedTransaction).not.toHaveBeenCalled();
    });
});
