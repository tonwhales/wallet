import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister'
import { storageQuery } from '../storage/storage';
import { SESSION_STARTED_AT } from './sessionStart';

// Remote configs whose age decides whether they may block the app or switch a feature on
const remoteConfigKeys = ['appVersionsConfig', 'flags'];

// Anything restored from disk was saved before this session. A later date means the device clock
// ran ahead at the time and has been corrected since: such a config would pass for a fresh server
// response, and react-query would not even refetch it. Drop it and ask the server again.
// The rest starts with no updates counted, so a count above zero means a response received in this
// session, whatever happens to the clock (see useAppVersionsConfirmed)
function restoreRemoteConfigs(restored: any) {
  const queries = restored?.clientState?.queries;
  if (Array.isArray(queries)) {
    const isRemoteConfig = (query: any) => remoteConfigKeys.includes(query?.queryKey?.[0]);
    restored.clientState.queries = queries
      .filter((query) => !isRemoteConfig(query) || query.state.dataUpdatedAt < SESSION_STARTED_AT)
      .map((query) => isRemoteConfig(query) ? { ...query, state: { ...query.state, dataUpdateCount: 0 } } : query);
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

    return restoreRemoteConfigs(restored);
  },
  retry: (e) => {
    console.error('Persist retry', e);
    return e.persistedClient;
  }
});