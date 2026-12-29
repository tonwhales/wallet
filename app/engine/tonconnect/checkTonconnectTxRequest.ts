import { getTimeSec } from '../../utils/getTimeSec';
import { Address, Cell } from '@ton/core';
import { Toaster } from '../../components/toast/ToastProvider';
import { SignRawTxParams } from './types';
import { CHAIN, RpcMethod, SEND_TRANSACTION_ERROR_CODES, WalletResponse } from '@tonconnect/protocol';
import { t } from '../../i18n/t';
import { saveErrorLog } from '../../storage';

export function checkTonconnectTxRequest(id: string, params: SignRawTxParams, callback: (response: WalletResponse<RpcMethod>) => void, isTestnet: boolean, toaster: Toaster, expectedSender?: string) {
    let errorMessage = 'Bad request';
    const validParams = !!params
        && Array.isArray(params.messages)
        && params.messages.every((msg) => {
            if (!msg || typeof msg !== 'object') {
                errorMessage = 'Invalid message';
                return false;
            }

            // check for valid amount
            if (typeof msg.amount !== 'string' || !/^\d+$/.test(msg.amount)) {
                errorMessage = 'Invalid amount';
                return false;
            }

            // check for valid address
            if (typeof msg.address !== 'string' || !msg.address) {
                errorMessage = 'Invalid address';
                return false;
            }
            try {
                Address.parseFriendly(msg.address);
            } catch (e) {
                saveErrorLog({
                    message: e instanceof Error ? e.message : String(e),
                    stack: e instanceof Error ? e.stack : undefined,
                    url: 'checkTonconnectTxRequest:parseAddress'
                });
                errorMessage = 'Invalid address';
                return false;
            }

            // check for valid payload
            if (!!msg.payload) {
                try {
                    Cell.fromBoc(Buffer.from(msg.payload, 'base64'))[0];
                } catch (e) {
                    saveErrorLog({
                        message: e instanceof Error ? e.message : String(e),
                        stack: e instanceof Error ? e.stack : undefined,
                        url: 'checkTonconnectTxRequest:parsePayload'
                    });
                    errorMessage = 'Invalid payload';
                    return false;
                }
            }

            // check for valid state init
            if (!!msg.stateInit) {
                try {
                    Cell.fromBoc(Buffer.from(msg.stateInit, 'base64'))[0];
                } catch (e) {
                    saveErrorLog({
                        message: e instanceof Error ? e.message : String(e),
                        stack: e instanceof Error ? e.stack : undefined,
                        url: 'checkTonconnectTxRequest:parseStateInit'
                    });
                    errorMessage = 'Invalid state init';
                    return false;
                }
            }

            // check for valid valid until
            if (params.valid_until !== undefined && (typeof params.valid_until !== 'number' || isNaN(params.valid_until))) {
                errorMessage = 'Invalid valid until';
                return false;
            }

            // check for valid selected network
            let validNetwork = true;
            if (!!params.network) {
                if (isTestnet) {
                    validNetwork = params.network === CHAIN.TESTNET;
                } else {
                    validNetwork = params.network === CHAIN.MAINNET;
                }
            }

            if (!validNetwork) {
                errorMessage = 'Invalid selected network';
                return false;
            }

            return true;
        });

    let senderMatches = true;
    if (validParams && expectedSender !== undefined && params.from !== undefined) {
        try {
            senderMatches = typeof params.from === 'string'
                && Address.parse(params.from).equals(Address.parse(expectedSender));
        } catch {
            senderMatches = false;
        }
        if (!senderMatches) {
            errorMessage = 'Invalid from address';
        }
    }

    if (!validParams || !senderMatches) {
        toaster.show({
            message: t('common.errorOccurred', { error: senderMatches ? errorMessage : t('products.transactionRequest.wrongFrom') }),
            type: 'error',
        });
        callback({
            error: {
                code: SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR,
                message: errorMessage,
            },
            id,
        });

        return false;
    }

    const { valid_until, messages } = params;

    if (!!valid_until && valid_until < getTimeSec()) {
        callback({
            error: {
                code: SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR,
                message: `Request timed out`,
            },
            id,
        });
        return false;
    }

    if (messages.length === 0) {
        callback({
            error: {
                code: SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR,
                message: `No messages`,
            },
            id,
        });
        return false;
    }

    return true;
}
