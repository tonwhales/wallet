import { readFileSync } from 'fs';
import { createHash } from 'node:crypto';
import { VersionedTransaction, SystemProgram, PublicKey, TransactionMessage } from '@solana/web3.js';
import vectors from './intent.vectors.json';
import { paymentIntent, usesDurableNonce } from './paymentIntent';

it('pins the byte-identical server fixtures', () => {
    expect(
        createHash('sha256')
            .update(readFileSync(require.resolve('./intent.vectors.json')))
            .digest('hex')
    ).toBe('b05f9d1bc23a8ade2b3b697272227e9d600e21c6bea62f7e5d7e6cf0b8bada75');
});
function checkVectors(intent: typeof paymentIntent) {
    for (const v of vectors) {
        const message = VersionedTransaction.deserialize(Buffer.from(v.transaction, 'base64')).message;
        const original = message.recentBlockhash;
        expect(intent(v.network === 'devnet', v.owner, message)).toBe(v.intent);
        expect(message.recentBlockhash).toBe(original);
        message.recentBlockhash = PublicKey.default.toBase58();
        expect(intent(v.network === 'devnet', v.owner, message)).toBe(v.intent);
        expect(intent(v.network !== 'devnet', v.owner, message)).not.toBe(v.intent);
    }
}
it('matches every server vector', () => checkVectors(paymentIntent));
it('runs the vectors with the actual application Buffer and TextDecoder', () => {
    const oldBuffer = global.Buffer,
        oldDecoder = global.TextDecoder;
    try {
        global.Buffer = require('@craftzdog/react-native-buffer').Buffer;
        global.TextDecoder = require('text-encoding-polyfill').TextDecoder;
        expect(global.Buffer).not.toBe(oldBuffer);
        expect(global.TextDecoder).not.toBe(oldDecoder);
        const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
        expect(() => decoder.decode(Uint8Array.of(255))).toThrow();
        expect(decoder.decode(Uint8Array.of(239, 187, 191, 97))).toBe('\ufeffa');
        jest.isolateModules(() => checkVectors(require('./paymentIntent').paymentIntent));
    } finally {
        global.Buffer = oldBuffer;
        global.TextDecoder = oldDecoder;
    }
});
it('detects nonce advancement only in the first position', () => {
    const payerKey = new PublicKey(vectors[0].owner);
    const advance = SystemProgram.nonceAdvance({ noncePubkey: PublicKey.default, authorizedPubkey: payerKey });
    const transfer = SystemProgram.transfer({ fromPubkey: payerKey, toPubkey: PublicKey.default, lamports: 1 });
    for (const instructions of [
        [advance, transfer],
        [transfer, advance]
    ]) {
        const tx = new TransactionMessage({ payerKey, recentBlockhash: PublicKey.default.toBase58(), instructions });
        for (const message of [tx.compileToLegacyMessage(), tx.compileToV0Message()])
            expect(usesDurableNonce(message)).toBe(instructions[0] === advance);
    }
});
