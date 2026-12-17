import { NativeModules, Platform } from 'react-native';

// Android builds read these values from assets/keys.json. Calling the native
// client with the public checkout's placeholders tears down the React bridge.
const { INTERCOM_ANDROID_API, INTERCOM_APP } = require('@assets/keys.json');
export const intercomConfigured = Platform.OS === 'ios'
    ? NativeModules.WalletServices?.intercomConfigured === true
    : !!(
        INTERCOM_ANDROID_API && !INTERCOM_ANDROID_API.includes('INTERCOM_ANDROID_API') &&
        INTERCOM_APP && !INTERCOM_APP.includes('INTERCOM_APP')
    );
