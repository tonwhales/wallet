import { DisconnectEvent, SessionCrypto } from "@tonconnect/protocol";
import { extensionKey } from "./useAddExtension";
import { sendTonConnectResponse } from "../../api/sendTonConnectResponse";
import { useRemoveConnectApp } from "./useRemoveConnectApp";
import { ConnectedAppConnectionRemote, TonConnectBridgeType } from '../../tonconnect/types';
import { useAppConnections, useConnectApp, useSelectedAccount } from "..";
import { useUpdatePendingRequests } from "./useUpdatePendingRequests";

export function useDisconnectApp(address?: string) {
    const getConnectApp = useConnectApp(address);
    const getConnections = useAppConnections(address);
    const removeConnectedApp = useRemoveConnectApp(address);
    const selectedAccount = useSelectedAccount();
    const account = address ?? selectedAccount?.addressString;
    const updatePendingRequests = useUpdatePendingRequests();

    return (endpoint: string, eventId: number | string) => {
        const app = getConnectApp(endpoint);
        let id = 0;

        if (typeof eventId === 'number') {
            id = eventId;
        } else {
            id = parseInt(eventId);
        }

        if (!app) {
            return;
        }

        const connections = getConnections(extensionKey(app.url));
        const remoteConnections = (connections ?? []).filter(
            (connection) => connection.type === TonConnectBridgeType.Remote,
        ) as ConnectedAppConnectionRemote[];

        remoteConnections.forEach((connection) => {
            // Send disconnect event
            const sessionCrypto = new SessionCrypto(connection.sessionKeyPair);
            const event: DisconnectEvent = { event: 'disconnect', id, payload: {} };
            sendTonConnectResponse({ response: event, sessionCrypto, clientSessionId: connection.clientSessionId });
        });

        // remove all requests of these sessions from the account they belong to
        if (account) {
            const isRemoved = (from: string) => remoteConnections.some((connection) => connection.clientSessionId === from);
            updatePendingRequests(account, (prev) => {
                return prev.some((item) => isRemoved(item.from)) ? prev.filter((item) => !isRemoved(item.from)) : prev;
            });
        }

        removeConnectedApp(app.url);
    }
}