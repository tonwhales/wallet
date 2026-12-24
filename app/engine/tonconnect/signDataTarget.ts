import { Address } from '@ton/core';
import { CHAIN } from '@tonconnect/protocol';
import { SignDataPayload } from './types';

// These are optional constraints on the signer, never a request to switch accounts.
export function matchesSignDataTarget(payload: SignDataPayload, signer: Address, testnet: boolean) {
    if (payload.network !== undefined && payload.network !== (testnet ? CHAIN.TESTNET : CHAIN.MAINNET)) {
        return false;
    }
    if (payload.from === undefined) {
        return true;
    }
    if (typeof payload.from !== 'string') {
        return false;
    }
    try {
        return Address.parse(payload.from).equals(signer);
    } catch {
        return false;
    }
}
