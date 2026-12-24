import { SEND_TRANSACTION_ERROR_CODES, SessionCrypto } from "@tonconnect/protocol";
import { Cell } from "@ton/core";
import { sendTonConnectResponse } from "../../api/sendTonConnectResponse";
import { SendTransactionError, SendTransactionRequest, SignDataRequest } from '../../tonconnect/types';

const errorMessage = 'Wallet declined request';
const unknownMessage = 'Transaction status is unknown';

// The transfer screen removes the request itself, from the account it belongs to
export function useConnectCallback() {
    return async (
        ok: boolean,
        result: Cell | null,
        request: SendTransactionRequest | SignDataRequest,
        sessionCrypto: SessionCrypto,
        unknown?: boolean
    ) => {
        const response = !ok
            ? new SendTransactionError(
                request.id,
                unknown ? SEND_TRANSACTION_ERROR_CODES.UNKNOWN_ERROR : SEND_TRANSACTION_ERROR_CODES.USER_REJECTS_ERROR,
                unknown ? unknownMessage : errorMessage
            )
            : { result: result?.toBoc({ idx: false }).toString('base64') ?? '', id: request.id };

        await sendTonConnectResponse({ response, sessionCrypto, clientSessionId: request.from });
    }
}