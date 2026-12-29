import { remoteTransfer } from '../../tonconnect/transferHistory';
import { useConnectAppByClientSessionId } from "../../hooks/dapps/useConnectApp";
import { CHAIN, SEND_TRANSACTION_ERROR_CODES, SessionCrypto } from "@tonconnect/protocol";
import { sendTonConnectResponse } from "../../api/sendTonConnectResponse";
import { getTimeSec } from "../../../utils/getTimeSec";
import { warn } from "../../../utils/log";
import { Address, Cell, fromNano, toNano } from "@ton/core";
import { useRemovePendingRequest } from "./useUpdatePendingRequests";
import { useSelectedAccount } from "../appstate/useSelectedAccount";
import { findRequestSigner, RequestOwner } from "../../tonconnect/requestOwner";
import { SendTransactionRequest, SignRawTxParams } from '../../tonconnect/types';
import { ConnectedApp } from "./useTonConnectExtenstions";
import { Toaster } from "../../../components/toast/ToastProvider";
import { getCurrentAddress } from "../../../storage/appState";
import { t } from "../../../i18n/t";
import { saveErrorLog } from "../../../storage";

export type OrderMessage = {
  amount: bigint,
  target: string,
  amountAll: boolean,
  payload: Cell | null,
  stateInit: Cell | null,
  extraCurrency?: {
    [k: number]: bigint;
  }
}

export type PreparedConnectTxRequest = {
  request: SendTransactionRequest,
  sessionCrypto: SessionCrypto,
  messages: OrderMessage[],
  app: ConnectedApp,
  // The account the request was made to: the only one that may send it
  owner: RequestOwner,
  network?: CHAIN,
  from?: string,
  validUntil?: number
}

// check if the request is valid and prepare the request for transfer fragment navigation
export function usePrepareConnectTxRequest(config: { isTestnet: boolean, toaster: Toaster, toastProps?: { marginBottom: number } }): (request: { from: string } & SendTransactionRequest) => PreparedConnectTxRequest | undefined {
  const findConnectedAppByClientSessionId = useConnectAppByClientSessionId();
  const selectedAccount = useSelectedAccount();
  const removePendingRequest = useRemovePendingRequest();
  const { toaster, isTestnet, toastProps } = config;

  return (request: { from: string } & SendTransactionRequest) => {
    // The list shows the requests of the selected account only
    const account = selectedAccount?.addressString;
    if (!account) {
      return;
    }

    const params = JSON.parse(request.params[0]) as SignRawTxParams;

    const isValidRequest =
      params
      && Array.isArray(params.messages)
      && params.messages.every((msg) => !!msg.address && !!msg.amount);

    const { session } = findConnectedAppByClientSessionId(request.from);
    if (!session) {
      removePendingRequest(account, request);
      return;
    }

    if (remoteTransfer(account, request.from, session.sessionKeyPair.publicKey, request.id.toString()).status() === 'handled') {
      removePendingRequest(account, request);
      return;
    }

    const sessionCrypto = new SessionCrypto(session.sessionKeyPair);
    const toasterErrorProps: { type: 'error', marginBottom?: number } = { type: 'error', marginBottom: toastProps?.marginBottom };
    const walletNetwork = isTestnet ? CHAIN.TESTNET : CHAIN.MAINNET;

    const deleteAndReportError = async (message: string, code: SEND_TRANSACTION_ERROR_CODES, toastMessage: string) => {
      // remove request from active requests locally
      removePendingRequest(account, request);

      // show error message to the user
      toaster.show({ ...toasterErrorProps, message: toastMessage });

      // send error response to the dApp client
      try {
        await sendTonConnectResponse({
          response: { error: { code, message }, id: request.id.toString() },
          sessionCrypto,
          clientSessionId: request.from
        });
      } catch (error) {
        saveErrorLog({
          message: error instanceof Error ? error.message : String(error),
          stack: error instanceof Error ? error.stack : undefined,
          url: 'usePrepareConnectRequest:sendTonConnectResponse'
        });
        toaster.push({
          ...toasterErrorProps,
          message: t('products.transactionRequest.failedToReportCanceled'),
        });
      }
    }

    const { valid_until, network, from, messages } = params;

    // check if the network is the same as the current wallet network
    if (!!network) {
      if (network !== walletNetwork) {
        deleteAndReportError(
          'Invalid from address',
          SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR,
          t('products.transactionRequest.wrongNetwork')
        );
        return;
      }
    }

    if (messages.length === 0) {
      deleteAndReportError(
        'No messages',
        SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR,
        t('products.transactionRequest.invalidRequest')
      );
      return;
    }

    // check if the from address is the same as the current wallet address
    if (!!from) {
      const current = getCurrentAddress();
      try {
        const fromAddress = Address.parse(from);

        if (!fromAddress.equals(current.address)) {
          deleteAndReportError(
            'Invalid from address',
            SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR,
            t('products.transactionRequest.wrongFrom')
          );
          return;
        }

      } catch {
        deleteAndReportError(
          'Invalid from address',
          SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR,
          t('products.transactionRequest.invalidFrom')
        );
        return;
      }
    }

    if (!isValidRequest) {
      deleteAndReportError(
        'Bad request',
        SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR,
        t('products.transactionRequest.invalidRequest')
      );
      return;
    }

    if (!!valid_until && valid_until < getTimeSec()) {
      deleteAndReportError(
        'Request expired',
        SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR,
        t('products.transactionRequest.expired')
      );
      return;
    }

    const { connectedApp } = findConnectedAppByClientSessionId(request.from);
    const owner = { account, sessionPublicKey: session.sessionKeyPair.publicKey };

    if (!connectedApp || !findRequestSigner(owner, request.from, connectedApp.url)) {
      deleteAndReportError(
        'Unknown account',
        SEND_TRANSACTION_ERROR_CODES.UNKNOWN_APP_ERROR,
        t('products.transactionRequest.noConnection')
      );
      return;
    }

    const orderMessages: OrderMessage[] = [];
    for (const message of params.messages) {
      const extraCurrency = message.extra_currency ? Object.fromEntries(Object.entries(message.extra_currency).map(([key, value]) => [key, BigInt(value)])) : undefined;

      try {
        const msg = {
          amount: toNano(fromNano(message.amount)),
          target: message.address,
          amountAll: false,
          payload: message.payload ? Cell.fromBoc(Buffer.from(message.payload, 'base64'))[0] : null,
          stateInit: message.stateInit ? Cell.fromBoc(Buffer.from(message.stateInit, 'base64'))[0] : null,
          extraCurrency
        }
        orderMessages.push(msg);
      } catch (error) {
        saveErrorLog({
          message: error instanceof Error ? error.message : String(error),
          stack: error instanceof Error ? error.stack : undefined,
          url: 'usePrepareConnectRequest:parseMessage'
        });
        warn(`usePrepareConnectRequest error: ${error}`);
        deleteAndReportError(
          'Failed to parse message',
          SEND_TRANSACTION_ERROR_CODES.BAD_REQUEST_ERROR,
          t('products.transactionRequest.invalidRequest')
        );
        return;
      }
    }

    return {
      request,
      sessionCrypto,
      messages: orderMessages,
      app: connectedApp,
      owner,
      network,
      from,
      validUntil: valid_until
    }
  }
}
