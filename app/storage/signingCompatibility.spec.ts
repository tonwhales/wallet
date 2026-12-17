import { createHash, pbkdf2Sync } from 'node:crypto';
import { dirname, resolve } from 'node:path';
import { Address, Cell, internal } from '@ton/core';
import { hmac_sha512, mnemonicToWalletKey, mnemonicValidate, sha256, sha256_sync, sha512, sha512_sync, signVerify } from '@ton/crypto';
import { Keypair, PublicKey, SystemProgram, Transaction } from '@solana/web3.js';
import { contractFromPublicKey } from '../engine/contractFromPublicKey';
import { WalletVersions } from '../engine/types/appstate';
import { ConnectReplyBuilder } from '../engine/tonconnect/ConnectReplyBuilder';
import { solanaAddressFromPublicKey } from '../utils/solana/address';
import { deriveUtilityKey } from './utilityKeys';

jest.mock('@craftzdog/react-native-buffer', () => jest.requireActual('node:buffer'));
jest.mock('../engine/tonconnect', () => ({}));
jest.mock('../engine/holders/dogsUtils', () => ({}));
jest.mock('./index', () => ({}));
jest.mock('../utils/getTimeSec', () => ({ getTimeSec: () => 1700000000 }));

// Deliberately public synthetic vector. The addresses must never receive funds.
const words = [...Array(23).fill('abandon'), 'clean'];
const keys = mnemonicToWalletKey(words);
const digest = (data: Buffer) => createHash('sha256').update(data).digest();

// Known answers computed with Python's hashlib and hmac.
const shaVectors = [
    {
        label: 'UTF-8',
        input: 'Tonhub 🔑',
        hash256: 'aa0df901b7847bf7b66b278c17da31dc2b42f4711401270211b1425438b4add1',
        hash512: 'ca703f59507213c010ec3a5444dc7629915d3ab8733e8139c25843ed1b6c5eea9c2db2018acb4bf9eab646058da0cad19850c03bbac2bbe06ac9a9a3eaa74a75'
    },
    {
        label: 'binary',
        input: Buffer.from([0, 127, 128, 255]),
        hash256: '89273d2f70b93285bb7ddb4bcee86a5347ca7159352e3cbdd20c23e9d1e507d3',
        hash512: '17dda6fe1a97849fa098317e4ccf82472b40c6b856f2bdbbb5fce388a2489c9ff228b21f58ad30db256dd4e2c732f729cd88601fd2279fd297db84ed00c3030d'
    }
];

it.each(shaVectors)('matches async and sync SHA-256/SHA-512 vectors for $label input', async ({ input, hash256, hash512 }) => {
    expect(sha256_sync(input).toString('hex')).toBe(hash256);
    expect((await sha256(input)).toString('hex')).toBe(hash256);
    expect(sha512_sync(input).toString('hex')).toBe(hash512);
    expect((await sha512(input)).toString('hex')).toBe(hash512);
});

it('matches HMAC-SHA512 for the same UTF-8 bytes as strings and buffers', async () => {
    const expected = 'a79ec973c8d2858795b8546199cbaa0af7b80c7075e8d2641acd0dd2e7d1c07c524e6b6c8b0b8d418e615ef87a65da6fc4478dfb5fddf92e08a7e1b95d9db2bb';
    const key = '11'.repeat(32);
    const message = 'Tonhub 🔑';
    expect((await hmac_sha512(key, message)).toString('hex')).toBe(expected);
    expect((await hmac_sha512(Buffer.from(key), Buffer.from(message))).toString('hex')).toBe(expected);
});

it('derives the original public and utility keys from the same words', async () => {
    expect(await mnemonicValidate(words)).toBe(true);
    expect((await keys).publicKey.toString('hex')).toBe('671e0395fd80ad296be2bca5cf5c85c23d3e4f832c3efb1b23cad3da9ca3fee4');
    const utilityKey = '391e81c2bc5a4f7f183ffbcd499f2996c7a97e6033d64e90f2f5a76f1d4963bb128e837f75c5a6a359eb763586e9d80a99ed5befcd714e2e3de8120cfe3e898a';
    expect((await deriveUtilityKey(words)).toString('hex')).toBe(utilityKey);
    expect((await deriveUtilityKey(words.map(word => `  ${word.toUpperCase()}  `))).toString('hex')).toBe(utilityKey);
});

it.each([
    {
        version: WalletVersions.v4R2,
        address: '0:ff5dd59ebce46d61c64132c863d994e141789485f5577f9c4301f319021d0c3b',
        mainnet: 'EQD_XdWevORtYcZBMshj2ZThQXiUhfVXf5xDAfMZAh0MO943',
        testnet: 'kQD_XdWevORtYcZBMshj2ZThQXiUhfVXf5xDAfMZAh0MO2W9',
        hash: 'a24b9f2545e917f2b5caa972fef53f708ef719c3fe9371db05cc94102219cdbe'
    },
    {
        version: WalletVersions.v5R1,
        address: '0:963a70dc8c0cea9c80ba4562adc70077fb6fec9e8d92bb5a005a5862843410e4',
        mainnet: 'EQCWOnDcjAzqnIC6RWKtxwB3-2_sno2Su1oAWlhihDQQ5KrP',
        testnet: 'kQDu-P8jvItEdJjrINrp4W3WcRpCdj8GyhjF2ivzUQMaNpV5',
        hash: '578253c8ac248f0dbc45c78ad255eba343410b5fac360ecb86a55cfe9cd61f7f'
    }
])('preserves the $version addresses and signed transfer cell', async ({ version, address, mainnet, testnet, hash }) => {
    const { publicKey, secretKey } = await keys;
    const wallet = contractFromPublicKey(publicKey, version, false);
    expect(wallet.address.toRawString()).toBe(address);
    expect(wallet.address.toString({ testOnly: false })).toBe(mainnet);
    expect(contractFromPublicKey(publicKey, version, true).address.toString({ testOnly: true })).toBe(testnet);
    const params = {
        seqno: 7, timeout: 1700000000, sendMode: 3, secretKey,
        messages: [internal({
            to: new Address(0, Buffer.alloc(32, 1)), value: 123456789n, bounce: false, body: 'offline'
        })]
    };
    const signer: { createTransfer(args: typeof params): Cell } = wallet;
    const transfer = signer.createTransfer(params);
    expect(transfer.hash().toString('hex')).toBe(hash);
});

it('signs an offline Solana transfer and rejects a changed amount', async () => {
    const { publicKey, secretKey } = await keys;
    const fromPubkey = solanaAddressFromPublicKey(publicKey);
    expect(fromPubkey.toBase58()).toBe('7wXYAr5yjowt4U4Jm6JNQZ6rWohuqpQyYLfgYiTYvvdH');
    const tx = new Transaction({ feePayer: fromPubkey, recentBlockhash: PublicKey.default.toBase58() });
    const payment = (lamports: number) => SystemProgram.transfer({ fromPubkey, toPubkey: PublicKey.default, lamports });
    tx.add(payment(10));
    tx.sign(Keypair.fromSecretKey(new Uint8Array(secretKey)));
    expect(tx.verifySignatures()).toBe(true);
    tx.instructions[0] = payment(11);
    expect(tx.verifySignatures()).toBe(false);
});

it('binds TON Connect proof to the wallet, domain, timestamp and challenge', async () => {
    const { publicKey, secretKey } = await keys;
    const wallet = contractFromPublicKey(publicKey, WalletVersions.v5R1, false);
    const url = 'https://wallet.example';
    const builder = new ConnectReplyBuilder({
        manifestUrl: url + '/manifest.json', items: [{ name: 'ton_proof', payload: 'challenge' }]
    }, { name: 'test', url, iconUrl: url + '/icon', termsOfUseUrl: undefined, privacyPolicyUrl: undefined });
    const [reply] = builder.createReplyItems(wallet.address.toString(), secretKey, publicKey, '', false);
    if (!('proof' in reply) || reply.name !== 'ton_proof') {
        throw Error('Missing proof');
    }
    const timestamp = Buffer.alloc(8);
    timestamp.writeBigUInt64LE(1700000000n);
    const proofHash = (challenge: string) => {
        const message = Buffer.concat([
            Buffer.from('ton-proof-item-v2/'), Buffer.alloc(4), wallet.address.hash,
            Buffer.from([14, 0, 0, 0]), Buffer.from('wallet.example'), timestamp, Buffer.from(challenge)
        ]);
        return digest(Buffer.concat([Buffer.from([255, 255]), Buffer.from('ton-connect'), digest(message)]));
    };
    const signature = Buffer.from(reply.proof.signature, 'base64');
    expect(signVerify(proofHash('challenge'), signature, publicKey)).toBe(true);
    expect(signVerify(proofHash('other'), signature, publicKey)).toBe(false);
});

describe('React Native TON crypto', () => {
    const fillRandomValues = jest.fn((bytes: Uint8Array) => {
        bytes.set([0, 0x7f, 0x80, 0xff]);
        return bytes;
    });
    const derive = jest.fn(async (password: string, salt: string, iterations: number, size: number, hash: string) => {
        expect(hash).toBe('sha-512');
        const key = pbkdf2Sync(Buffer.from(password, 'base64'), Buffer.from(salt, 'base64'), iterations, size, 'sha512');
        // Android's Base64.DEFAULT encoder can append a line break.
        return key.toString('base64') + '\n';
    });

    beforeEach(() => {
        fillRandomValues.mockClear();
        derive.mockClear();
    });

    async function withNativeCrypto(check: (crypto: typeof import('@ton/crypto')) => Promise<void>) {
        // Jest defaults to "main". Metro selects the package's "react-native" entry.
        const manifestPath = require.resolve('@ton/crypto-primitives/package.json');
        const manifest = jest.requireActual<{ 'react-native': string }>(manifestPath);
        const nativeEntry = resolve(dirname(manifestPath), manifest['react-native']);
        const nodeCrypto = 'crypto';
        // The installed Jest provides this method, but @types/jest predates it.
        const runtime = jest as typeof jest & {
            isolateModulesAsync(check: () => Promise<void>): Promise<void>;
        };
        try {
            await runtime.isolateModulesAsync(async () => {
                jest.doMock('@ton/crypto-primitives', () => jest.requireActual(nativeEntry));
                jest.doMock('expo-crypto', () => ({ getRandomValues: fillRandomValues }));
                jest.doMock('react-native', () => ({ NativeModules: { Pbkdf2: { derive } } }));
                // Metro resolves TweetNaCl's optional Node crypto import to an empty module.
                jest.doMock(nodeCrypto, () => ({}));
                await check(jest.requireActual<typeof import('@ton/crypto')>('@ton/crypto'));
            });
        } finally {
            jest.dontMock('@ton/crypto-primitives');
            jest.dontMock('expo-crypto');
            jest.dontMock('react-native');
            jest.dontMock(nodeCrypto);
        }
    }

    it.each(shaVectors)('preserves sync and async SHA vectors for $label input', async ({ input, hash256, hash512 }) => {
        await withNativeCrypto(async crypto => {
            expect(crypto.sha256_sync(input).toString('hex')).toBe(hash256);
            expect((await crypto.sha256(input)).toString('hex')).toBe(hash256);
            expect(crypto.sha512_sync(input).toString('hex')).toBe(hash512);
            expect((await crypto.sha512(input)).toString('hex')).toBe(hash512);
        });
    });

    it.each([
        { format: 'strings', key: 'key\x00tail', message: 'before\x00after\x00' },
        { format: 'buffers', key: Buffer.from('key\x00tail'), message: Buffer.from('before\x00after\x00') }
    ])('includes embedded NULs in the HMAC key and message as $format', async ({ key, message }) => {
        await withNativeCrypto(async crypto => {
            expect((await crypto.hmac_sha512(key, message)).toString('hex')).toBe(
                'fc074ee51093aeedadc51d36aaa1a38bbc24a2d71a6791cdbc2354a58c9288394f' +
                '2b98f428414263e9bedab490080c61989d4f38a5389db89ceb2c6c5ba24e34'
            );
        });
    });

    it('sends binary PBKDF2 input through the native bridge as base64', async () => {
        await withNativeCrypto(async crypto => {
            const password = Buffer.from([0, 0x70, 0x61, 0x73, 0x73, 0, 0xff]);
            const salt = Buffer.from([0, 0x73, 0x61, 0x6c, 0x74, 0, 0x80]);
            const key = await crypto.pbkdf2_sha512(password, salt, 4096, 32);
            expect(derive).toHaveBeenCalledWith('AHBhc3MA/w==', 'AHNhbHQAgA==', 4096, 32, 'sha-512');
            expect(key.toString('hex')).toBe('3abbc42452139ce701d25a9d444a7d77a3a3eef81b53f6b149921df6268dc719');
        });
    });

    it('keeps the existing PIN key and public key with the native derivation path', async () => {
        await withNativeCrypto(async crypto => {
            const salt = '11'.repeat(32);
            const key = await crypto.pbkdf2_sha512('1357', salt, 100000, 32);
            expect(derive).toHaveBeenCalledWith('MTM1Nw==', Buffer.from(salt).toString('base64'), 100000, 32, 'sha-512');
            expect(key.toString('hex')).toBe('01bdfd0b740644434587108c13bf40cc957811e6519c10e9830f5a4b91891a15');
            expect((await crypto.mnemonicToWalletKey(words)).publicKey.toString('hex')).toBe(
                '671e0395fd80ad296be2bca5cf5c85c23d3e4f832c3efb1b23cad3da9ca3fee4'
            );
        });
    });

    it('fills one fresh byte array per request through Expo Crypto', async () => {
        await withNativeCrypto(async crypto => {
            const first = await crypto.getSecureRandomBytes(4);
            const second = await crypto.getSecureRandomBytes(4);
            expect(first).toEqual(Buffer.from([0, 0x7f, 0x80, 0xff]));
            expect(second).toEqual(first);
            expect(fillRandomValues).toHaveBeenCalledTimes(2);
            const [[firstArray], [secondArray]] = fillRandomValues.mock.calls;
            expect(firstArray).toBeInstanceOf(Uint8Array);
            expect(firstArray).toHaveLength(4);
            expect(secondArray).not.toBe(firstArray);
        });
    });

    it.each([false, true])('rejects unavailable native randomness with __DEV__ set to %s', async dev => {
        const unavailable = Error('native randomness unavailable');
        fillRandomValues.mockImplementationOnce(() => { throw unavailable; });
        await withNativeCrypto(async crypto => {
            const runtime = globalThis as typeof globalThis & { __DEV__?: boolean };
            const previousDev = runtime.__DEV__;
            const mathRandom = jest.spyOn(Math, 'random');
            runtime.__DEV__ = dev;
            try {
                await expect(crypto.getSecureRandomBytes(4)).rejects.toBe(unavailable);
                expect(fillRandomValues).toHaveBeenCalledTimes(1);
                expect(mathRandom).not.toHaveBeenCalled();
            } finally {
                if (previousDev === undefined) {
                    delete runtime.__DEV__;
                } else {
                    runtime.__DEV__ = previousDev;
                }
                mathRandom.mockRestore();
            }
        });
    });
});
