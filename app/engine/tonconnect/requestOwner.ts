import { Address } from '@ton/core';
import { getAppState } from '../../storage/appState';
import { SelectedAccount } from '../types';
import { getIsTestnet } from '../state/network';
import { getFullConnectionsMap, getFullExtensionsMap } from '../state/tonconnect';
import { ConnectedAppConnectionRemote, TonConnectBridgeType } from './types';

// The account a request was made to. Remote requests also carry the wallet key of their session
export type RequestOwner = {
    account: string,
    sessionPublicKey?: string
}

function getRemoteSessions(clientSessionId: string) {
    const extensions = getFullExtensionsMap();
    return Object.entries(getFullConnectionsMap()).flatMap(([account, apps]) => {
        // Connections outlive a disconnected app, so only count the ones of connected apps
        return Object.entries(apps)
            .filter(([key]) => !!extensions[account]?.[key])
            .flatMap(([key, connections]) => connections
                .filter((item): item is ConnectedAppConnectionRemote => item.type === TonConnectBridgeType.Remote && item.clientSessionId === clientSessionId)
                .map((item) => ({ account, url: extensions[account][key].url, publicKey: item.sessionKeyPair.publicKey }))
            );
    });
}

/**
 * The only account that holds this exact session, whichever account is selected now.
 */
export function findSessionAccount(clientSessionId: string, sessionPublicKey: string): string | null {
    const accounts = new Set(getRemoteSessions(clientSessionId)
        .filter((item) => item.publicKey === sessionPublicKey)
        .map((item) => item.account));
    return accounts.size === 1 ? [...accounts][0] : null;
}

/**
 * Whether the app is connected to the account, which may be one of a Ledger.
 */
export function isAppConnected(account: string, appUrl: string): boolean {
    return Object.values(getFullExtensionsMap()[account] ?? {}).some((app) => app.url === appUrl);
}

/**
 * The account that may sign the request, read from the storage at the time of the call.
 * Null when there is any doubt: the account or its connection is gone, it is not an account
 * with keys in the app (Ledger), or several accounts share the client session.
 */
export function findRequestSigner(owner: RequestOwner | undefined, clientSessionId: string, appUrl: string): SelectedAccount | null {
    if (!owner?.account) {
        return null;
    }

    const address = Address.parse(owner.account);
    const signer = getAppState().addresses.find((item) => item.address.equals(address));
    if (!signer) {
        return null;
    }
    const account = address.toString({ testOnly: getIsTestnet() });

    // Requests of the in-app browser have no session
    if (!clientSessionId) {
        return isAppConnected(account, appUrl) ? signer : null;
    }

    const sessions = getRemoteSessions(clientSessionId);
    const isOwner = sessions.length > 0
        && sessions.every((item) => item.account === account)
        && sessions.some((item) => item.publicKey === owner.sessionPublicKey && item.url === appUrl);
    return isOwner ? signer : null;
}
