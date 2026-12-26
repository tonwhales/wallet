import React, { memo } from "react";
import { View, Text, Pressable, StyleProp, ViewStyle, ImageRequireSource } from "react-native";
import { useTheme } from "../../engine/hooks";
import { ImageSource, Image as ExpoImage } from 'expo-image';

export const ProductBanner = memo((props: {
    onPress?: () => void,
    title: string,
    subtitle?: string,
    illustration?: ImageSource | ImageRequireSource,
    reverse?: boolean,
    multiline?: boolean,
    fullWidthTitle?: boolean,
    style?: StyleProp<ViewStyle>,
    illustrationStyle?: StyleProp<ViewStyle>,
}) => {
    const theme = useTheme();
    const title = (
        <Text
            style={{
                color: theme.textPrimary, fontWeight: '600', fontSize: 17, lineHeight: 24,
                ...(props.fullWidthTitle && { paddingHorizontal: 20, paddingTop: 20 })
            }}
            ellipsizeMode={'tail'}
            numberOfLines={props.multiline ? undefined : 1}
        >
            {props.title}
        </Text>
    );

    return (
        <Pressable
            onPress={props.onPress}
            style={({ pressed }) => {
                return [
                    {
                        opacity: pressed ? 0.5 : 1,
                        ...(props.multiline ? { minHeight: 106 } : { height: 106 }),
                        backgroundColor: theme.surfaceOnBg,
                        borderRadius: 20,
                    },
                    props.style
                ]
            }}
        >
            {props.fullWidthTitle && title}
            <View style={{ flexDirection: 'row', flexGrow: 1, alignItems: 'center', paddingLeft: props.reverse ? 20 : 0, paddingRight: props.reverse ? 0 : 20 }}>
                {(!!props.illustration && props.reverse) && (
                    <View style={[{
                        height: 74, width: 96,
                        justifyContent: 'center', alignItems: 'center',
                        overflow: 'hidden',
                        backgroundColor: theme.surfaceOnBg,
                        borderRadius: 10
                    }, props.illustrationStyle]}>
                        <ExpoImage resizeMode={'contain'} source={props.illustration} style={{ height: 74, width: 96 }} />
                    </View>
                )}
                <View style={{
                    justifyContent: 'space-between', padding: 20,
                    ...(props.fullWidthTitle && { paddingTop: 8 }),
                    flexGrow: 1, flexShrink: 1
                }}>
                    {!props.fullWidthTitle && title}
                    {!!props.subtitle && (
                        <Text
                            style={{
                                color: theme.textSecondary,
                                fontSize: 15,
                                lineHeight: 20,
                                flex: props.multiline ? 0 : 1, flexShrink: 1
                            }}
                            ellipsizeMode={'tail'}
                            numberOfLines={props.multiline ? undefined : 2}
                            adjustsFontSizeToFit={!props.multiline}
                            minimumFontScale={0.95}
                        >
                            {props.subtitle}
                        </Text>
                    )}
                </View>
                {(!!props.illustration && !props.reverse) && (
                    <View style={{ height: 74, width: 96, justifyContent: 'center', alignItems: 'center' }}>
                        <ExpoImage resizeMode={'contain'} source={props.illustration} style={{ height: 74, width: 96 }} />
                    </View>
                )}
            </View>
        </Pressable>
    );
});