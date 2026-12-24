import { RpcMethod, SEND_TRANSACTION_ERROR_CODES, WalletResponse } from "@tonconnect/protocol";
import { useLedgerTransport } from "../../../fragments/ledger/components/TransportContext";
import { SignRawTxParams } from "../../tonconnect/types";
import { useTypedNavigation } from "../../../utils/useTypedNavigation";
import { Address } from "@ton/core";
import { parseAnyStringAddress } from "../../../utils/parseAnyStringAddress";
import { useNetwork } from "..";
import { createUnsafeLedgerOrder } from "../../../fragments/secure/ops/Order";
import { validateLedgerJettonTransfer } from "../../../utils/holders/validateLedgerJettonTransfer";
import { TransferCallback, TransferRequest } from "../../../fragments/secure/transfer/transferRequest";

export function useHoldersLedgerTonconnectHandler<T extends RpcMethod>(): (id: string, params: SignRawTxParams, callback: (response: WalletResponse<T>) => void, domain: string, request: TransferRequest) => void {
    const ledgerContext = useLedgerTransport();
    const navigation = useTypedNavigation();
    const { isTestnet } = useNetwork();

    return async (id: string, params: SignRawTxParams, callback: (response: WalletResponse<T>) => void, domain: string, request: TransferRequest) => {

        if (!ledgerContext?.tonTransport) {
            ledgerContext?.onShowLedgerConnectionError();
            callback({
                error: {
                    code: SEND_TRANSACTION_ERROR_CODES.UNKNOWN_APP_ERROR,
                    message: 'Ledger not connected',
                },
                id
            });
            return;
        }

        if (!ledgerContext.addr || !Address.parse(ledgerContext.addr.address).equals(Address.parse(request.owner.account))) {
            callback({
                error: {
                    code: SEND_TRANSACTION_ERROR_CODES.UNKNOWN_APP_ERROR,
                    message: 'Unknown account',
                },
                id
            });
            return;
        }

        if (params.messages.length === 0 || params.messages.length > 1) {
            callback({
                error: {
                    code: SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR,
                    message: 'Invalid messages count',
                },
                id
            });
            return;
        }

        const msg = params.messages[0];

        let target: {
            isBounceable: boolean;
            isTestOnly: boolean;
            address: Address;
        };

        try {
            target = parseAnyStringAddress(msg.address, isTestnet);
        } catch {
            callback({
                error: {
                    code: SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR,
                    message: 'Invalid address',
                },
                id
            });
            return;
        }

        let order = validateLedgerJettonTransfer(msg);

        if (!order) {
            order = createUnsafeLedgerOrder(msg);
        }

        const resCallback: TransferCallback = (ok, result, unknown) => {
            if (ok) {
                callback({ result: { result: result?.toBoc()?.toString('base64') }, id });
            } else {
                callback({
                    error: {
                        code: unknown ? SEND_TRANSACTION_ERROR_CODES.UNKNOWN_ERROR : SEND_TRANSACTION_ERROR_CODES.USER_REJECTS_ERROR,
                        message: unknown ? 'Transaction status is unknown' : 'User rejected',
                    },
                    id
                });
            }
        }

        navigation.navigateLedgerSignTransfer({ text: null, order, request, callback: resCallback });
    }
}