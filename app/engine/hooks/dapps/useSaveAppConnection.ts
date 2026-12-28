import { useSetTonConnectExtensions } from "../../hooks/dapps/useTonConnectExtenstions";
import { ConnectedAppConnection } from '../../tonconnect/types';
import { extensionKey } from "./useAddExtension";
import { useSetAppsConnectionsState } from "./useSetTonconnectConnections";

export function useSaveAppConnection() {
    const updateAddressExtensions = useSetTonConnectExtensions();
    const setConnections = useSetAppsConnectionsState();

    return (async ({
        address,
        app,
        connections
    }: {
        address: string,
        app: { url: string, name: string, iconUrl: string, autoConnectDisabled: boolean, manifestUrl: string },
        connections: ConnectedAppConnection[]
    }) => {
        const key = extensionKey(app.url);

        // A reconnect may refresh the manifest. Leave earlier Recoil snapshots intact.
        updateAddressExtensions(address, (doc) => ({
            ...doc,
            [key]: { ...doc[key], ...app, date: Date.now() }
        }));

        setConnections(
            address,
            (prev) => {
                if (prev[key]) {
                    return {
                        ...prev,
                        [key]: [...prev[key], ...connections]
                    }
                }
                return {
                    ...prev,
                    [key]: [...connections]
                }
            },
        );
    });
}