import * as React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Item } from '../../components/Item';
import { fragment } from '../../fragment';
import { getApplicationKey, getBiometricsState, getPasscodeState, loadKeyStorageRef, loadKeyStorageType } from '../../storage/secureStorage';
import { ItemButton } from '../../components/ItemButton';
import { ScrollView } from 'react-native-gesture-handler';
import { ItemGroup } from '../../components/ItemGroup';
import { useLocalStorageStatus, useTheme } from '../../engine/hooks';
import { useNetwork } from '../../engine/hooks';
import { Typography } from '../../components/styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { copyText } from '../../utils/copyText';
import { ToastDuration, useToaster } from '../../components/toast/ToastProvider';
import { t } from '../../i18n/t';
function loadStorageState() {
    const biometricsState = getBiometricsState();
    const passcodeState = getPasscodeState();
    return {
        biometricsState,
        passcodeState,
    }
}

export const DevStorageFragment = fragment(() => {
    const theme = useTheme();
    const { isTestnet } = useNetwork();
    const [localStorageStatus] = useLocalStorageStatus();
    const insets = useSafeAreaInsets();
    const toaster = useToaster();

    let [value, setValue] = React.useState('');

    const initialState = loadStorageState();
    const [keysStorageState, setKeysStorageState] = React.useState(initialState);

    React.useEffect(() => {
        (async () => {
            try {
                await getApplicationKey();
                setValue(t('common.ok'));
            } catch (e) {
                console.warn(e);
                setValue(t('common.error'));
            }
        })();
    }, []);
    let ref = loadKeyStorageRef();
    let kind = loadKeyStorageType();

    const onCopy = () => {
        copyText(localStorageStatus.keys.join('\n '));
        toaster.show(
            {
                message: t('common.copied'),
                type: 'default',
                duration: ToastDuration.SHORT,
            }
        );
    }

    return (
        <ScrollView style={{ flexGrow: 1 }} contentContainerStyle={{ paddingBottom: insets.bottom }}>
            <View style={{ backgroundColor: theme.backgroundPrimary, flexGrow: 1, paddingHorizontal: 16 }}>
                <ItemGroup style={{
                    marginBottom: 16, marginTop: 16,
                    backgroundColor: theme.surfaceOnBg,
                    borderRadius: 16,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}>
                    <View style={{ marginHorizontal: 16, width: '100%' }}>
                        <Item title={t('devTools.storage.kind')} hint={kind} />
                    </View>
                    <View style={{ marginHorizontal: 16, width: '100%' }}>
                        <Item title={t('devTools.storage.ref')} hint={ref} />
                    </View>
                    <View style={{ marginHorizontal: 16, width: '100%' }}>
                        <Item title={t('devTools.storage.key')} hint={value} />
                    </View>

                </ItemGroup>

                <ItemGroup style={{
                    marginBottom: 16,
                    backgroundColor: theme.surfaceOnBg,
                    borderRadius: 14,
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexShrink: 1,
                }}>
                    <View style={{ marginHorizontal: 16, width: '100%' }}>
                        <Item title={t('devTools.storage.biometrics')} hint={keysStorageState.biometricsState ?? t('devTools.storage.unset')} />
                    </View>
                    <View style={{ marginHorizontal: 16, width: '100%' }}>
                        <Item title={t('devTools.storage.passcode')} hint={keysStorageState.passcodeState ?? t('devTools.storage.unset')} />
                    </View>

                    <View style={{ marginHorizontal: 16, width: '100%' }}>
                        <ItemButton
                            leftIcon={require('../../../assets/ic_backup.png')}
                            title={t('devTools.storage.check')}
                            onPress={() => {
                                const stored = loadStorageState();
                                setKeysStorageState(stored);
                            }}
                        />
                    </View>
                </ItemGroup>
                <View style={{ marginHorizontal: 16, marginBottom: 16, width: '100%' }}>
                    <Text style={[Typography.semiBold15_20, { color: theme.textPrimary }]} >{t('devTools.storage.local')}</Text>
                </View>
                <ItemGroup style={{
                    marginBottom: 16,
                    backgroundColor: theme.surfaceOnBg,
                    borderRadius: 14,
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexShrink: 1,
                }}>
                    {localStorageStatus.lastChecked === 0 && (
                        <View style={{ marginHorizontal: 16, marginBottom: 16, width: '100%' }}>
                            <Text style={[Typography.semiBold15_20, { color: theme.textPrimary, marginLeft: 16 }]} >{t('devTools.storage.openHolders')}</Text>
                        </View>
                    )}

                    <View style={{ marginHorizontal: 16, width: '100%' }}>
                        <Item title={t('devTools.storage.object')} hint={localStorageStatus.isObjectAvailable ? t('devTools.available') : t('devTools.unavailable')} />
                    </View>
                    <View style={{ marginHorizontal: 16, width: '100%' }}>
                        <Item title={t('devTools.storage.readWrite')} hint={localStorageStatus.isAvailable ? t('devTools.available') : t('devTools.unavailable')} />
                    </View>
                    <View style={{ marginHorizontal: 16, width: '100%' }}>
                        <Item title={t('devTools.storage.size')} hint={localStorageStatus.totalSizeBytes?.toString() ?? t('devTools.storage.unset')} />
                    </View>
                    <View style={{ marginHorizontal: 16, width: '100%' }}>
                        <Item title={t('devTools.storage.count')} hint={localStorageStatus.keys.length?.toString() ?? t('devTools.storage.noKeys')} />
                    </View>
                    <TouchableOpacity onPress={onCopy} style={{ marginHorizontal: 16, width: '100%' }}>
                        <Text style={{ marginHorizontal: 16, fontSize: 10, color: theme.textSecondary }}>
                            {localStorageStatus.error}
                            {localStorageStatus.keys.join('\n ')}
                        </Text>
                    </TouchableOpacity>
                </ItemGroup>
            </View>
        </ScrollView>
    );
});