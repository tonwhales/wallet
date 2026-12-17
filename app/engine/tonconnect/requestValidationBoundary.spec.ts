import { Address } from '@ton/core';
import { SEND_TRANSACTION_ERROR_CODES } from '@tonconnect/protocol';
import { checkTonconnectSignRequest } from './checkTonconnectSignRequest';
import { checkTonconnectTxRequest } from './checkTonconnectTxRequest';
import type { SignRawMessage } from './types';

jest.mock('../../i18n/t', () => ({ t: (key: string) => key }));
jest.mock('../../storage', () => ({ saveErrorLog: jest.fn() }));

const recipient = new Address(0, Buffer.alloc(32, 1)).toString();
const requestId = 'invalid-offline-request';
const rejection = expect.objectContaining({
    id: requestId,
    error: expect.objectContaining({ code: SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR })
});

function callbacks() {
    return {
        respond: jest.fn(),
        toaster: { show: jest.fn(), clear: jest.fn(), push: jest.fn(), pop: jest.fn() }
    };
}

describe('TON Connect validation at the wallet entry point', () => {
    it('accepts a legitimate multi-message transaction including a zero-value message', () => {
        const { respond, toaster } = callbacks();
        const secondRecipient = new Address(0, Buffer.alloc(32, 2)).toString();
        const params = {
            messages: [
                { address: recipient, amount: '0' },
                { address: secondRecipient, amount: '9007199254740993' }
            ]
        };
        expect(checkTonconnectTxRequest(requestId, params, respond, false, toaster)).toBe(true);
        expect(respond).not.toHaveBeenCalled();
    });

    it.each(['invalid', '-1', '1.5'])('rejects the whole batch when its second nanocoin amount is %s', amount => {
        const { respond, toaster } = callbacks();
        const params = { messages: [{ address: recipient, amount: '1' }, { address: recipient, amount }] };
        const result = checkTonconnectTxRequest(requestId, params, respond, false, toaster);
        expect(result).toBe(false);
        expect(respond).toHaveBeenCalledTimes(1);
        expect(respond).toHaveBeenCalledWith(rejection);
    });

    it.each([
        { amount: '1' } as SignRawMessage,
        { amount: '1', address: '' },
        JSON.parse('null') as SignRawMessage
    ])('rejects the whole batch with an invalid second message %#', message => {
        const { respond, toaster } = callbacks();
        const result = checkTonconnectTxRequest(requestId, { messages: [{ address: recipient, amount: '1' }, message] }, respond, false, toaster);
        expect(result).toBe(false);
        expect(respond).toHaveBeenCalledTimes(1);
        expect(respond).toHaveBeenCalledWith(rejection);
    });

    it.each(['+/8=', '+/8', '-_8=', '-_8', 'AAEC', 'AA==', 'AA'])('accepts valid binary signData in compatible Base64 format %s', bytes => {
        const { respond, toaster } = callbacks();
        const result = checkTonconnectSignRequest(requestId, { type: 'binary', bytes }, respond, toaster);
        expect(result).toBe(true);
        expect(respond).not.toHaveBeenCalled();
    });

    it.each(['invalid!', 'A', 'AA=', 'AA===', 'AA=A', 'AB=='])('rejects binary signData with invalid Base64 (%s)', bytes => {
        const { respond, toaster } = callbacks();
        const result = checkTonconnectSignRequest(requestId, { type: 'binary', bytes }, respond, toaster);
        expect(result).toBe(false);
        expect(respond).toHaveBeenCalledTimes(1);
        expect(respond).toHaveBeenCalledWith(rejection);
    });
});
