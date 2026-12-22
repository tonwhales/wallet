import { memo } from "react";
import { Pressable, Text, View } from "react-native";
import { TxElement } from "../../../engine/ai/markup-types";
import { Typography } from "../../styles";
import { useNetwork, useTheme } from "../../../engine/hooks";
import { useTypedNavigation } from "../../../utils/useTypedNavigation";
import { HoldersAppParams, HoldersAppParamsType } from "../../../fragments/holders/HoldersAppFragment";
import { formatTxAmount } from "../../../engine/ai";
import { MessageTxIcon } from ".";
import { t } from "../../../i18n/t";
import { formatDate } from "../../../utils/dates";

export const MessageTx = memo(({ element, isTab }: { element: TxElement, isTab?: boolean }) => {
    const theme = useTheme();
    const { isTestnet } = useNetwork();
    const navigation = useTypedNavigation();
    const { type, hash, id, title, merchant, merchantCategory, date } = element.attributes;

    const { isNeg, text: amountText } = formatTxAmount(element);
    const amountTextColor = isNeg ? theme.textPrimary : theme.accentGreen;

    const handlePress = () => {
        try {
            switch (type) {
                case 'ton':
                    // TODO: добавить навигацию для TON транзакций
                    break;
                case 'solana':
                    // TODO: добавить навигацию для Solana транзакций
                    break;
                case 'holders': {
                    if (!id) return;
                    const holdersNavParams: HoldersAppParams = {
                        type: HoldersAppParamsType.Transaction,
                        id: id
                    }
                    if (isTab) {
                        navigation.navigateHolders(holdersNavParams, isTestnet);
                        return;
                    }
                    navigation.navigateHolders(holdersNavParams, isTestnet, undefined, true);
                    return;
                }
                default:
                    break;
            }
        } catch (error) {
            console.warn('Failed to navigate to transaction:', error);
        }
    };

    const getTypeLabel = () => {
        switch (type) {
            case 'ton':
                return 'TON';
            case 'solana':
                return 'Solana';
            case 'holders':
                return 'Holders';
            default:
                return '';
        }
    };

    const typeLabel = getTypeLabel();
    const transaction = typeLabel ? t('aiChat.tx.transaction', { type: typeLabel }) : t('common.transaction');
    const displayTitle = (type === 'holders' && merchant) || title || transaction;
    const displayDescription = type === 'holders' && merchantCategory
        ? t(`aiChat.tx.categories.${merchantCategory}`)
        : transaction;

    return (
        <Pressable
            onPress={handlePress}
            style={({ pressed }) => ({
                backgroundColor: theme.elevation,
                borderRadius: 12,
                paddingHorizontal: 12,
                paddingVertical: 8,
                marginVertical: 2,
                opacity: pressed ? 0.7 : 1,
                borderWidth: 1,
                borderColor: theme.divider,
            })}
        >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <MessageTxIcon element={element} />
                <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text
                            style={[Typography.semiBold17_24, { color: theme.textPrimary, marginBottom: 4, flexShrink: 1 }]}
                            numberOfLines={1}
                            ellipsizeMode="tail"
                        >
                            {displayTitle}
                        </Text>
                        <Text
                            style={[Typography.semiBold17_24, { color: amountTextColor, marginBottom: 4 }]}
                            numberOfLines={1}
                        >
                            {amountText}
                        </Text>
                    </View>

                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text
                            style={[Typography.regular15_20, { color: theme.textSecondary, flexShrink: 1 }]}
                            numberOfLines={1}
                            ellipsizeMode="tail"
                        >
                            {displayDescription}
                        </Text>
                        {date && (
                            <Text style={[Typography.regular15_20, { color: theme.textSecondary }]}>
                                {formatDate(date / 1000)}
                            </Text>
                        )}
                    </View>

                    {hash && (
                        <Text
                            style={[Typography.regular13_18, { color: theme.textSecondary, marginTop: 2 }]}
                            numberOfLines={1}
                        >
                            {hash.slice(0, 8)}...{hash.slice(-6)}
                        </Text>
                    )}
                </View>
            </View>
        </Pressable>
    );
});
