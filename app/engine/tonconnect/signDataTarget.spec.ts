import { Address } from '@ton/core';
import { CHAIN } from '@tonconnect/protocol';
import { matchesSignDataTarget } from './signDataTarget';
import { SignDataPayload } from './types';

const account = new Address(0, Buffer.alloc(32, 1));
const text = { type: 'text', text: 'QA' } as const;

it('accepts unspecified targets and both raw and user-friendly addresses', () => {
    expect(matchesSignDataTarget(text, account, false)).toBe(true);
    for (const from of [account.toRawString(), account.toString(), account.toString({ bounceable: false })]) {
        expect(matchesSignDataTarget({ ...text, from, network: CHAIN.MAINNET }, account, false)).toBe(true);
    }
});

it('matches only the requested network', () => {
    for (const testnet of [true, false]) {
        expect(matchesSignDataTarget({ ...text, network: CHAIN.TESTNET }, account, testnet)).toBe(testnet);
        expect(matchesSignDataTarget({ ...text, network: CHAIN.MAINNET }, account, testnet)).toBe(!testnet);
    }
});

it.each([{ from: '' }, { from: null }, { from: new Address(0, Buffer.alloc(32, 2)).toString() },
    { network: -239 }, { network: null }, { network: 'unrecognized' }])('refuses mismatches and invalid targets %p', target => {
    expect(matchesSignDataTarget({ ...text, ...target } as SignDataPayload, account, false)).toBe(false);
});
