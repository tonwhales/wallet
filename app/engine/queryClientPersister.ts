import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister'
import { storageQuery } from '../storage/storage';
import { SESSION_STARTED_AT } from './sessionStart';

// Remote configs whose age decides whether they may block the app or switch a feature on
const remoteConfigKeys = ['appVersionsConfig', 'flags'];

// Anything restored from disk was saved before this session. A later date means the device clock
// ran ahead at the time and has been corrected since: such a config would pass for a fresh server
// response, and react-query would not even refetch it. Drop it and ask the server again
function dropPostdatedConfigs(restored: any) {
  const queries = restored?.clientState?.queries;
  if (Array.isArray(queries)) {
    restored.clientState.queries = queries.filter((query) => (
      !remoteConfigKeys.includes(query?.queryKey?.[0]) || query.state.dataUpdatedAt < SESSION_STARTED_AT
    ));
  }
  return restored;
}

const clientStorage = {
  setItem: (key: string, value: string) => {
    storageQuery.set(key, value);
  },
  getItem: (key: string) => {
    const value = storageQuery.getString(key);
    return value === undefined ? null : value;
  },
  removeItem: (key: string) => {
    storageQuery.delete(key);
  },
};

(BigInt.prototype as any).toJSON = function () {
  return 'bn=' + this.toString();
};

export const clientPersister = createSyncStoragePersister({ 
  storage: clientStorage,
  deserialize: (cachedString) => {
    let restored = JSON.parse(cachedString, (key, value) => {
      if (typeof value === 'string' && value.startsWith('bn=')) {
        let numericPart = value.slice(3);
        return BigInt(numericPart);
      }
      return value;
    });

    return dropPostdatedConfigs(restored);
  },
  retry: (e) => {
    console.error('Persist retry', e);
    return e.persistedClient;
  }
});