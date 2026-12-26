import { Platform, Pressable, View, Text } from "react-native"
import { fragment } from "../fragment"
import { StatusBar } from "expo-status-bar"
import { useLanguage, useTheme } from "../engine/hooks";
import { ScreenHeader } from "../components/ScreenHeader";
import { t } from "../i18n/t";
import { useTypedNavigation } from "../utils/useTypedNavigation";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { lagnTitles, SupportedLanguages } from "../i18n/resources";
import { availableLanguages } from "../i18n/locale";
import { ScrollView } from "react-native-gesture-handler";
import { useReboot } from "../utils/RebootContext";

import IcCheck from "@assets/ic-check.svg";
import { Typography } from "../components/styles";

export const LanguageFragment = fragment(() => {
    const theme = useTheme();
    const navigation = useTypedNavigation();
    const safeArea = useSafeAreaInsets();
    const reboot = useReboot();
    const [lang, setLang] = useLanguage();

    const onLangSelected = (lang: SupportedLanguages) => {
        setLang(lang);
        setTimeout(reboot, 100);
    }

    return (
        <View style={{ flex: 1 }}>
            <StatusBar style={Platform.select({
                android: theme.style === 'dark' ? 'light' : 'dark',
                ios: 'light'
            })} />
            <ScreenHeader
                title={t('settings.language')}
                onClosePressed={navigation.goBack}
                style={Platform.select({ android: { paddingTop: safeArea.top } })}
            />
            <ScrollView
                style={{ flex: 1, marginTop: 16 }}
                contentContainerStyle={{ gap: 8, paddingBottom: safeArea.bottom }}
            >
                {availableLanguages.map((key) => {
                    const isSelected = lang === key;
                    return (
                        <Pressable
                            key={key}
                            accessibilityRole="radio"
                            accessibilityState={{ checked: isSelected }}
                            style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
                            onPress={() => onLangSelected(key)}
                        >
                            <View
                                style={[
                                    {
                                        flexDirection: 'row',
                                        gap: 12,
                                        alignItems: 'center',
                                        padding: 20,
                                        borderRadius: 20,
                                        backgroundColor: theme.surfaceOnElevation,
                                        marginBottom: 16, marginHorizontal: 16
                                    },
                                ]}>
                                <Text style={[{ flex: 1, color: theme.textPrimary }, Typography.semiBold17_24]}>
                                    {lagnTitles[key]}
                                </Text>
                                <View style={{
                                    justifyContent: 'center', alignItems: 'center',
                                    height: 24, width: 24,
                                    backgroundColor: isSelected ? theme.accent : theme.divider,
                                    borderRadius: 12
                                }}>
                                    {isSelected && (
                                        <IcCheck
                                            color={theme.white}
                                            height={16} width={16}
                                            style={{ height: 16, width: 16 }}
                                        />
                                    )}
                                </View>
                            </View>
                        </Pressable>
                    );
                })}
            </ScrollView>
        </View>
    )
})