import { sha256_sync } from '@ton/crypto';
import { storagePersistence } from '../../storage/storage';

// Keep a bounded history for each remote connection. Do not retain amounts,
// recipients, request bodies, raw identifiers, or the session's secret key.
const limit = 256;
export type TransferStatus = 'new' | 'handled' | 'unavailable';

function digest(value: string) {
    return sha256_sync(Buffer.from(value, 'utf8')).toString('hex');
}

export function remoteTransfer(account: string, client: string, sessionPublicKey: string, id: string) {
    const key = 'tonconnect/transactions/v1/' + digest(JSON.stringify([account, client, sessionPublicKey]));
    const entry = digest(id);

    function check(record: boolean): TransferStatus {
        try {
            const value = storagePersistence.getString(key);
            const ids: unknown = value === undefined ? [] : JSON.parse(value);
            if (!Array.isArray(ids) || ids.length > limit || ids.some(item => typeof item !== 'string' || !/^[a-f0-9]{64}$/.test(item))) {
                return 'unavailable';
            }
            if (ids.includes(entry)) {
                return 'handled';
            }
            if (record) {
                const next = JSON.stringify([...ids.slice(1 - limit), entry]);
                storagePersistence.set(key, next);
                if (storagePersistence.getString(key) !== next) {
                    return 'unavailable';
                }
            }
            return 'new';
        } catch {
            return 'unavailable';
        }
    }

    return { status: () => check(false), claim: () => check(true) };
}
