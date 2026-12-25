import React, { ReactNode, memo, useEffect } from "react"
import { View, Text, StyleProp, ViewStyle, TextStyle, useWindowDimensions } from "react-native"
import { CloseButton } from "./navigation/CloseButton";
import { TypedNavigation, useTypedNavigation } from "../utils/useTypedNavigation";
import { NativeStackNavigationOptions } from "@react-navigation/native-stack";
import { BackButton } from "./navigation/BackButton";
import { ThemeType } from "../engine/state/theme";
import { useTheme } from "../engine/hooks";
import { PerfText } from "./basic/PerfText";
import { Typography } from "./styles";

export function useScreenHeader(
    navigation: TypedNavigation,
    theme: ThemeType,
    options: {
        title?: string,
        textColor?: string,
        tintColor?: string,
        onBackPressed?: () => void,
        onClosePressed?: () => void,
        rightButton?: ReactNode,
        leftButton?: ReactNode,
        headerComponentStyle?: StyleProp<ViewStyle>,
    } & NativeStackNavigationOptions
) {
    useEffect(() => {
        navigation.setOptions({
            ...options,
            headerShown: options.headerShown,
            headerSearchBarOptions: options.headerSearchBarOptions,
            contentStyle: options.contentStyle,
            headerLeft: () => {
                return (
                    options.leftButton ? options.leftButton : !!options.onBackPressed
                        ? <BackButton onPress={options.onBackPressed} />
                        : null
                );
            },
            title: options.title,
            headerTitleStyle: {
                color: options.textColor ?? theme.textPrimary,
                fontWeight: '600',
                fontSize: 17
            },
            headerStyle: options.headerSearchBarOptions ? {
                backgroundColor: theme.elevation,
            } : undefined,
            headerBackVisible: true,
            headerRight: () => {
                return (
                    options.rightButton ? options.rightButton : !!options.onClosePressed
                        ? <CloseButton onPress={options.onClosePressed} />
                        : null
                );
            },
            header: options.headerSearchBarOptions
                ? undefined
                : () => {
                    return (
                        <ScreenHeader
                            style={[
                                {
                                    backgroundColor: theme.backgroundPrimary,
                                    borderTopLeftRadius: 16,
                                    borderTopRightRadius: 16,
                                    paddingHorizontal: 16,
                                },
                                options.headerStyle,
                                options.headerComponentStyle
                            ]}
                            title={options.title}
                            textColor={options.textColor}
                            tintColor={options.tintColor}
                            onBackPressed={options.onBackPressed}
                            onClosePressed={options.onClosePressed}
                            rightButton={options.rightButton}
                            leftButton={options.leftButton}
                        />
                    );
                },
        });
    }, [navigation, options, theme]);
}

export type ScreenHeaderProps = {
    style?: StyleProp<ViewStyle>,
    title?: string,
    fitTitle?: boolean,
    titleStyle?: StyleProp<TextStyle>,
    textColor?: string,
    tintColor?: string,
    onBackPressed?: () => void,
    onClosePressed?: () => void,
    closeButtonStyle?: StyleProp<ViewStyle>,
    rightButton?: ReactNode,
    leftButton?: ReactNode,
    titleComponent?: ReactNode,
    options?: NativeStackNavigationOptions
}

function FittedTitle({ title, color, style }: { title: string, color: string, style?: StyleProp<TextStyle> }) {
    const { fontScale } = useWindowDimensions();
    const largeText = fontScale > 1.3;
    return (
        <Text
            style={[Typography.semiBold17_24, { color, textAlign: 'center' }, style]}
            adjustsFontSizeToFit={!largeText}
            minimumFontScale={0.85}
            numberOfLines={largeText ? undefined : 2}
        >
            {title}
        </Text>
    );
}

export const ScreenHeader = memo((
    {
        style,
        title,
        fitTitle,
        titleStyle,
        textColor,
        tintColor,
        onBackPressed,
        onClosePressed,
        closeButtonStyle,
        leftButton,
        rightButton,
        titleComponent,
        options
    }: ScreenHeaderProps
) => {
    const navigation = useTypedNavigation();
    const theme = useTheme();

    useEffect(() => {
        navigation.setOptions({
            headerShown: false,
            ...options
        })
    }, [options]);

    const fitSingleTitle = fitTitle && title && !leftButton && !rightButton && !titleComponent
        && !!onBackPressed !== !!onClosePressed;
    return (
        <View style={[{ width: '100%' }, style]}>
            <View style={{
                flexDirection: 'row', alignItems: 'center',
                ...(fitSingleTitle ? { minHeight: 44 } : { height: 44 }),
                marginTop: 14
            }}>
                <View style={{
                    ...(fitSingleTitle ? { flex: 1, paddingHorizontal: onClosePressed ? 56 : 40 } : { position: 'absolute' as const, top: 0, bottom: 0, left: 0, right: 0 }),
                    justifyContent: 'center', alignItems: 'center'
                }}>
                    {fitSingleTitle ? (
                        <FittedTitle title={title} color={textColor ?? theme.textPrimary} style={titleStyle} />
                    ) : !!title && !titleComponent && (
                        <PerfText style={[{ color: textColor ?? theme.textPrimary, maxWidth: '60%' }, Typography.semiBold17_24, titleStyle]}
                            ellipsizeMode={'tail'}
                            numberOfLines={1}
                        >
                            {title}
                        </PerfText>
                    )}
                    {titleComponent}
                </View>
                {!!onBackPressed && !leftButton && (
                    <BackButton onPress={onBackPressed} style={fitSingleTitle ? { position: 'absolute', start: 0 } : undefined} />
                )}
                {!!onClosePressed && !rightButton && (
                    <>
                        {!fitSingleTitle && <View style={{ flexGrow: 1 }} />}
                        <CloseButton
                            onPress={onClosePressed}
                            style={[{ marginEnd: 16 }, fitSingleTitle ? { position: 'absolute', end: 0 } : undefined, closeButtonStyle]}
                        />
                    </>
                )}
                {!onBackPressed && !!leftButton && (leftButton)}
                {!onClosePressed && !!rightButton && (
                    <>
                        <View style={{ flexGrow: 1 }} />
                        {rightButton}
                    </>
                )}
            </View>
        </View>
    );
});
ScreenHeader.displayName = 'ScreenHeader';