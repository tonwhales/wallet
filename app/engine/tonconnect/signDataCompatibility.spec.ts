import { Address, beginCell } from '@ton/core';
import { keyPairFromSeed, sign, signVerify } from '@ton/crypto';
import { checkTonconnectSignRequest } from './checkTonconnectSignRequest';
import type { SignDataPayload } from './types';
import { createCellHash, createTextBinaryHash } from './utils';

jest.mock('../../i18n/t', () => ({ t: (key: string) => key }));
jest.mock('../../storage', () => ({ saveErrorLog: jest.fn() }));

const address = new Address(-1, Buffer.alloc(32, 8));
const domain = 'wallet.example';
const timestamp = 1_700_000_000;
// Deliberately public signing key for offline compatibility checks.
const keys = keyPairFromSeed(Buffer.alloc(32, 11));

function hashPayload(payload: SignDataPayload, host: string, time: number) {
    return payload.type === 'cell'
        ? createCellHash(payload, address, host, time)
        : createTextBinaryHash(payload, address, host, time);
}

it.each<{ payload: SignDataPayload; digest: string; signature: string }>([
    {
        payload: { type: 'text', text: 'Approve 1 GRAM ✓' },
        digest: '4e21a5795dd221ac548d59aa6d4aa2fc2422cb38f941f9e55dcb541123579631',
        signature: 'S1Mf/CCqzdWuIKkIxTdPzRT7FUQfNtnQvfCPBLbEHBG6ab87h+no3AFQdYmi/gP/u9tTgBpP0AuzPRMFXjkhBg=='
    },
    {
        payload: { type: 'binary', bytes: 'AAUKgP8=' },
        digest: 'faf8c634cd821b8718740aab37e50ecb2d6714936bb6542f5ff419475c99fba9',
        signature: 'QnoxroUwXWO37ePMq3b5Hj/JFlHA5mliYtmR5pFdtLC2oJAiX1P4pi2JyefP+0LRUgUlxxacPCB6eSrDsju8CA=='
    },
    {
        payload: {
            type: 'cell', schema: 'test#_ value:uint8 = Test;',
            cell: beginCell().storeUint(0xa6, 8).endCell().toBoc().toString('base64')
        },
        digest: 'e0b6d30c89eda06f4e57a8aabae3ae0422b1147aaed693fe280dac22845c75f1',
        signature: 'Rt7PCcx2GuCqGy52tj4F8F3KB2YIJcE+6pKZ6XfpiX/F/K4QZFytsd2Lh/MXjbl/f7HZrj6XKTzAqc4QH+gzDw=='
    }
])('preserves the $payload.type digest and signature and binds both domain and timestamp', ({ payload, digest, signature }) => {
    const respond = jest.fn();
    const toaster = { show: jest.fn(), clear: jest.fn(), push: jest.fn(), pop: jest.fn() };
    expect(checkTonconnectSignRequest('fixture', payload, respond, toaster)).toBe(true);
    expect(respond).not.toHaveBeenCalled();

    const hash = hashPayload(payload, domain, timestamp);
    expect(hash.toString('hex')).toBe(digest);
    const signed = sign(hash, keys.secretKey);
    expect(signed.toString('base64')).toBe(signature);
    expect(signVerify(hash, signed, keys.publicKey)).toBe(true);
    expect(signVerify(hashPayload(payload, 'other.example', timestamp), signed, keys.publicKey)).toBe(false);
    expect(signVerify(hashPayload(payload, domain, timestamp + 1), signed, keys.publicKey)).toBe(false);
});
