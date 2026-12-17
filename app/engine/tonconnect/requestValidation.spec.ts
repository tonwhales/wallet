import { Address, beginCell } from '@ton/core';
import { CHAIN, SEND_TRANSACTION_ERROR_CODES } from '@tonconnect/protocol';
import { checkTonconnectSignRequest } from './checkTonconnectSignRequest';
import { checkTonconnectTxRequest } from './checkTonconnectTxRequest';
import { tonconnectRpcReqScheme } from './codecs';
import type { SignDataPayload, SignRawTxParams } from './types';

jest.mock('../../i18n/t', () => ({ t: (key: string) => key }));
jest.mock('../../storage', () => ({ saveErrorLog: jest.fn() }));
jest.mock('../../utils/getTimeSec', () => ({ getTimeSec: () => 1_700_000_000 }));

const requestId = 'offline-request';
const validUntil = 1_700_000_120;
const recipient = new Address(0, Buffer.alloc(32, 1));
const body = beginCell().storeUint(0, 32).storeStringTail('offline test').endCell().toBoc().toString('base64');
const message = { amount: '100000001', address: recipient.toString(), payload: body };

function callbacks() {
    return {
        respond: jest.fn(),
        toaster: { show: jest.fn(), clear: jest.fn(), push: jest.fn(), pop: jest.fn() }
    };
}

describe('TON Connect transaction requests', () => {
    it('accepts a future testnet request with a valid payload and leaves callbacks silent', () => {
        const { respond, toaster } = callbacks();
        const params = { messages: [message], network: CHAIN.TESTNET, valid_until: validUntil };
        expect(checkTonconnectTxRequest(requestId, params, respond, true, toaster)).toBe(true);
        expect(respond).not.toHaveBeenCalled();
        expect(toaster.show).not.toHaveBeenCalled();
    });

    it.each<[string, SignRawTxParams, boolean]>([
        ['Invalid selected network', { messages: [message], network: CHAIN.MAINNET }, true],
        ['Invalid selected network', { messages: [message], network: CHAIN.TESTNET }, false],
        ['Request timed out', { messages: [message], valid_until: 1_699_999_999 }, false],
        ['No messages', { messages: [] }, false],
        ['Invalid valid until', { messages: [message], valid_until: NaN }, false],
        ['Invalid amount', { messages: [{ ...message, amount: '' }] }, false],
        ['Invalid address', { messages: [{ ...message, address: 'invalid' }] }, false],
        ['Invalid payload', { messages: [{ ...message, payload: 'AQID' }] }, false],
        ['Invalid state init', { messages: [{ ...message, stateInit: 'AQID' }] }, false],
        ['Invalid address', { messages: [message, { ...message, address: 'invalid' }] }, false]
    ])('returns one correlated BAD_REQUEST response for %s', (error, params, isTestnet) => {
        const { respond, toaster } = callbacks();
        expect(checkTonconnectTxRequest(requestId, params, respond, isTestnet, toaster)).toBe(false);
        expect(respond).toHaveBeenCalledTimes(1);
        expect(respond).toHaveBeenCalledWith({
            id: requestId,
            error: { code: SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR, message: error }
        });
    });
});

describe('TON Connect sign-data requests', () => {
    it.each<SignDataPayload>([
        { type: 'text', text: 'Authorize this session' },
        { type: 'binary', bytes: 'AQID' },
        { type: 'cell', schema: 'payload#_ timestamp:uint32 = Payload;', cell: body }
    ])('accepts valid $type without a response before authentication', payload => {
        const { respond, toaster } = callbacks();
        expect(checkTonconnectSignRequest(requestId, payload, respond, toaster)).toBe(true);
        expect(respond).not.toHaveBeenCalled();
        expect(toaster.show).not.toHaveBeenCalled();
    });

    it.each<[string, SignDataPayload]>([
        ['Invalid text content', { type: 'text', text: '' }],
        ['Invalid binary content', { type: 'binary', bytes: '' }],
        ['Invalid cell schema', { type: 'cell', schema: '', cell: body }],
        ['Invalid cell format', { type: 'cell', schema: 'payload#_ timestamp:uint32 = Payload;', cell: 'AQID' }]
    ])('returns a single error for %s', (error, payload) => {
        const { respond, toaster } = callbacks();
        expect(checkTonconnectSignRequest(requestId, payload, respond, toaster)).toBe(false);
        expect(respond).toHaveBeenCalledTimes(1);
        expect(respond).toHaveBeenCalledWith({
            id: requestId,
            error: { code: SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR, message: error }
        });
    });

    it('rejects unknown RPC methods and incorrectly encoded envelope params', () => {
        for (const request of [
            { method: 'unknown', params: ['{}'], id: requestId },
            { method: 'signData', params: [{ type: 'text', text: 'offline' }], id: requestId },
            { method: 'sendTransaction', params: ['{}', '{}'], id: requestId }
        ]) {
            expect(tonconnectRpcReqScheme.safeParse(request).success).toBe(false);
        }
        expect(tonconnectRpcReqScheme.safeParse({ method: 'disconnect', id: requestId }).success).toBe(true);
    });
});
