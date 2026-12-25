import { View, Text, Platform, Pressable, ScrollView } from "react-native";
import { systemFragment } from "../../systemFragment";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTypedNavigation } from "../../utils/useTypedNavigation";
import { RoundButton } from "../../components/RoundButton";
import { t } from "../../i18n/t";
import { useTheme } from "../../engine/hooks";
import { StatusBar } from "expo-status-bar";
import { ScreenHeader } from "../../components/ScreenHeader";

export const ScreenCaptureFragment = systemFragment(() => {
    const theme = useTheme();
    const safeArea = useSafeAreaInsets();
    const navigation = useTypedNavigation();

    return (
        <View style={{
            flex: 1,
            justifyContent: 'flex-end',
            paddingTop: safeArea.top,
        }}>
            <StatusBar style={Platform.select({
                android: theme.style === 'dark' ? 'light' : 'dark',
                ios: 'light'
            })} />
            {Platform.OS === 'android' && (
                <ScreenHeader
                    onClosePressed={navigation.goBack}
                />
            )}
            <Pressable
                onPress={navigation.goBack}
                style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }}
            />
            <View style={{
                ...Platform.select({
                    ios: { minHeight: '50%' as const, maxHeight: '90%' as const },
                    android: { flex: 1 }
                }),
                backgroundColor: Platform.OS === 'android' ? theme.backgroundPrimary : theme.surfaceOnElevation,
                borderTopEndRadius: 20, borderTopStartRadius: 20,
                padding: 16,
                paddingBottom: safeArea.bottom === 0 ? 32 : safeArea.bottom + 16
            }}>
                <ScrollView style={{ flexGrow: 1, flexShrink: 1 }}>
                    <Text style={{
                        fontSize: 32, lineHeight: 38,
                        fontWeight: '600',
                        color: theme.textPrimary,
                        marginTop: 16,
                    }}>
                        {t('screenCapture.title')}
                    </Text>
                    <Text style={{
                        fontSize: 17, lineHeight: 24,
                        fontWeight: '400',
                        color: theme.textSecondary,
                        marginTop: 12,
                    }}>
                        {t('screenCapture.description')}
                    </Text>
                </ScrollView>
                <RoundButton
                    multiline
                    style={{ marginTop: 16 }}
                    onPress={navigation.goBack}
                    title={t('screenCapture.action')}
                />
            </View>
        </View>
    );
});