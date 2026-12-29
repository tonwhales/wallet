// Without 'node:' babel replaces it with the native module of the app
import { createHash, createPublicKey, verify } from 'node:crypto';
import { Address } from '@ton/core';

// The answer to a signData request with a text, as a dApp gets it
export type SignedText = {
    signature: string,
    address: string,
    timestamp: number,
    domain: string,
    payload: { type: 'text', text: string }
};

// What a dApp checks on its server. It is written from the message format in the TON Connect docs and shares
// no code with the wallet, so a mistake there does not repeat here. It also fits an answer copied from a device:
// sha256(0xffff "ton-connect/sign-data/" workchain hash len(domain) domain time "txt" len(text) text), ed25519
export function verifySignedText({ signature, address, timestamp, domain, payload }: SignedText, publicKey: Buffer): boolean {
    const int = (value: number) => { const bytes = Buffer.alloc(4); bytes.writeInt32BE(value); return bytes; };
    const sized = (value: string) => { const bytes = Buffer.from(value, 'utf8'); return [int(bytes.length), bytes]; };
    const time = Buffer.alloc(8);
    time.writeBigUInt64BE(BigInt(timestamp));
    const { workChain, hash } = Address.parseRaw(address);
    const message = Buffer.concat([
        Buffer.from('ffff', 'hex'), Buffer.from('ton-connect/sign-data/'), int(workChain), hash,
        ...sized(domain), time, Buffer.from('txt'), ...sized(payload.text)
    ]);
    // The fixed header of an ed25519 public key in DER
    const key = createPublicKey({ key: Buffer.concat([Buffer.from('302a300506032b6570032100', 'hex'), publicKey]), format: 'der', type: 'spki' });
    return verify(null, createHash('sha256').update(message).digest(), key, Buffer.from(signature, 'base64'));
}
