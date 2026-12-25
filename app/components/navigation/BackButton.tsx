import React from "react";
import { DirectionContext } from "../../i18n/direction";
import { Pressable, StyleProp, ViewStyle, Image } from "react-native";
import { useTypedNavigation } from "../../utils/useTypedNavigation";
import { useTheme } from "../../engine/hooks";

export const BackButton = React.memo((props: {
    onPress?: () => void,
    style?: StyleProp<ViewStyle>,
    iconTintColor?: string,
}) => {
    const rtl = React.useContext(DirectionContext) === 'rtl';
    const theme = useTheme();
    const navigation = useTypedNavigation();

    return (
        <Pressable
            style={({ pressed }) => [
                {
                    opacity: pressed ? 0.5 : 1,
                    backgroundColor: theme.surfaceOnElevation,
                    borderRadius: 32,
                    height: 32, width: 32,
                    justifyContent: 'center', alignItems: 'center',
                },
                props.style
            ]}
            onPress={() => {
                (props.onPress ?? navigation.goBack)();
            }}
        >
            <Image
                style={{
                    tintColor: props.iconTintColor ?? theme.textSecondary,
                    height: 10, width: 6,
                    justifyContent: 'center', alignItems: 'center',
                    start: -1,
                    transform: [{ scaleX: rtl ? -1 : 1 }]
                }}
                source={require('@assets/ic-nav-back.png')}
            />
        </Pressable>
    )
})