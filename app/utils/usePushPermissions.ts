import { createPermissionHook } from 'expo-modules-core';
import { getPermissionsAsync, requestPermissionsAsync } from 'expo-notifications';

export const usePushPermissions = createPermissionHook({
    getMethod: getPermissionsAsync,
    requestMethod: requestPermissionsAsync,
});
