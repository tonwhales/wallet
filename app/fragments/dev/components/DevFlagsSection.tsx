import * as React from 'react';
import { t } from '../../../i18n/t';
import { Alert, Platform, View } from 'react-native';
import { ItemButton } from '../../../components/ItemButton';
import { whalesConnectEndpoint } from '../../../engine/clients';
import { WHALES_CONNECT_DEFAULT_ENDPOINT, whalesConnectOverrideKey } from '../../../engine/endpoints';
import { FLAG_DEFAULTS, FlagKey } from '../../../engine/flags/flagRegistry';
import { resolveFlagValue } from '../../../engine/flags/resolveFlagValue';
import { useFlagsSnapshot } from '../../../engine/hooks/flags';
import { storage } from '../../../storage/storage';

const itemStyle = { marginHorizontal: 16, width: '100%' } as const;

function saveEndpoint(value: string | undefined) {
    if (value) {
        storage.set(whalesConnectOverrideKey, value);
    } else {
        storage.delete(whalesConnectOverrideKey);
    }
    Alert.alert(t('devTools.flags.endpoint'), t('devTools.flags.restart'));
}

function onChangeEndpoint() {
    if (Platform.OS === 'ios') {
        Alert.prompt(
            t('devTools.flags.endpoint'),
            t('devTools.flags.prompt', { endpoint: WHALES_CONNECT_DEFAULT_ENDPOINT }),
            (value) => saveEndpoint(value.trim() || undefined),
            'plain-text',
            whalesConnectEndpoint
        );
        return;
    }
    Alert.alert(t('devTools.flags.endpoint'), t('devTools.flags.resetTo', { endpoint: WHALES_CONNECT_DEFAULT_ENDPOINT }), [
        { text: t('common.cancel'), style: 'cancel' },
        { text: t('devTools.flags.reset'), onPress: () => saveEndpoint(undefined) }
    ]);
}

export const DevFlagsSection = React.memo(() => {
    const snapshot = useFlagsSnapshot();
    const now = Date.now();
    const keys = Object.keys(FLAG_DEFAULTS) as FlagKey[];

    return (
        <>
            <View style={itemStyle}>
                <ItemButton multiline marqueeHint title={t('devTools.flags.endpoint')} onPress={onChangeEndpoint} hint={whalesConnectEndpoint} />
            </View>
            {keys.map((key) => {
                const value = String(resolveFlagValue(key, snapshot, now));
                return (
                    <View key={key} style={itemStyle}>
                        <ItemButton multiline
                            title={t('devTools.flags.flag', { key })}
                            hint={snapshot ? value : t('devTools.flags.defaultValue', { value })}
                        />
                    </View>
                );
            })}
        </>
    );
});
