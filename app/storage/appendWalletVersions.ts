import { contractFromPublicKey } from '../engine/contractFromPublicKey';
import { SelectedAccount, WalletVersions } from '../engine/types/appstate';
import type { AppState } from './appState';

// Prepare a single state update so a failed derivation cannot leave a partial import.
export function appendWalletVersions(
    state: AppState,
    wallet: Pick<SelectedAccount, 'publicKey' | 'utilityKey' | 'secretKeyEnc'>,
    versions: WalletVersions[],
    isTestnet: boolean
): AppState {
    if (!versions.length) {
        throw Error('Missing wallet version');
    }
    const addresses = state.addresses.slice();
    let selected = state.selected;
    for (const version of versions) {
        if (version !== WalletVersions.v4R2 && version !== WalletVersions.v5R1) {
            throw Error('Unsupported wallet version');
        }
        const { address } = contractFromPublicKey(wallet.publicKey, version, isTestnet);
        selected = addresses.findIndex(account => account.address.equals(address));
        if (selected < 0) {
            selected = addresses.length;
            addresses.push({
                ...wallet,
                address,
                addressString: address.toString({ testOnly: isTestnet }),
                version
            });
        }
    }
    return { addresses, selected };
}
