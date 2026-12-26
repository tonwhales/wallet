import React from "react";
import { Alert, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AndroidToolbar } from "../../components/topbar/AndroidToolbar";
import { RoundButton } from "../../components/RoundButton";
import { FragmentMediaContent } from "../../components/FragmentMediaContent";
import { t } from "../../i18n/t";
import { systemFragment } from "../../systemFragment";
import { doUpgrade } from "../../storage/appState";
import { useTypedNavigation } from "../../utils/useTypedNavigation";
import { useTheme } from '../../engine/hooks';
import { useNetwork } from "../../engine/hooks/network/useNetwork";
import { resolveOnboarding } from "../resolveOnboarding";

export const WalletUpgradeFragment = systemFragment(() => {
    const theme = useTheme();
    const { isTestnet } = useNetwork();
    const safeArea = useSafeAreaInsets();
    const navigation = useTypedNavigation();
    const onUpgrade = React.useCallback(async () => {
        try {
            await doUpgrade(isTestnet);
        } catch {
            Alert.alert(t('common.error'), t('migrate.failed'));
            return;
        }
        const route = resolveOnboarding(isTestnet, false);
        navigation.navigateAndReplaceAll(route);
    }, [isTestnet, navigation]);
    const onBackup = React.useCallback(() => {
        navigation.navigate('WalletBackup', { back: true });
    }, []);
    return (
        <View style={{
            flex: 1,
            alignSelf: 'stretch', alignItems: 'center',
            backgroundColor: theme.surfaceOnBg,
            paddingTop: Platform.OS === 'android' ? safeArea.top : 0,
            paddingBottom: Platform.OS === 'ios' ? (safeArea.bottom ?? 0) + 16 : 0,
        }}>
            <AndroidToolbar pageTitle={t('secure.upgradeTitle')} />
            <ScrollView
                style={{ flex: 1, width: '100%' }}
                contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}
            >
                <FragmentMediaContent
                    animation={require('../../../assets/animations/lock.json')}
                    title={t('secure.upgradeTitle')}
                >
                    <Text style={{
                        textAlign: 'center',
                        color: theme.textThird,
                        fontSize: 16,
                        marginTop: 14,
                    }}>
                        {t('secure.upgradeMessage')}
                    </Text>
                </FragmentMediaContent>
            </ScrollView>
            <View style={{ marginHorizontal: 16, marginTop: 16, marginBottom: safeArea.bottom, alignSelf: 'stretch' }}>
                <RoundButton multiline title={t('secure.allowUpgrade')} action={onUpgrade} />
                <Pressable
                    onPress={onBackup}
                    style={({ pressed }) => {
                        return {
                            opacity: pressed ? 0.5 : 1,
                            alignSelf: 'center',
                            marginTop: 26,
                            justifyContent: 'center',
                            alignItems: 'center',
                        }
                    }}
                >
                    <Text style={{
                        textAlign: 'center',
                        fontSize: 17,
                        fontWeight: '600',
                        color: theme.accent
                    }}>
                        {t('secure.backup')}
                    </Text>
                </Pressable>
            </View>
        </View >
    );
});
