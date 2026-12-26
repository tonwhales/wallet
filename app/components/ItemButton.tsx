import * as React from 'react';
import { AccessibilityInfo, Pressable, ScrollView, View, Text, Image, ImageSourcePropType, ActivityIndicator } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import Animated, {
    cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withTiming
} from 'react-native-reanimated';
import { useAnimatedPressedInOut } from '../utils/useAnimatedPressedInOut';
import { useTheme } from '../engine/hooks';
import { DirectionContext } from '../i18n/direction';
import { memo, useCallback, useEffect, useState } from 'react';
import { PerfView } from './basic/PerfView';

import Chevron from '@assets/ic-chevron-down.svg';

function MarqueeHint({ value, color }: { value: string, color: string }) {
    const focused = useIsFocused();
    const [reduceMotion, setReduceMotion] = useState(true);
    const [width, setWidth] = useState(0);
    const [contentWidth, setContentWidth] = useState(0);
    const offset = useSharedValue(0);
    const animatedStyle = useAnimatedStyle(() => ({ transform: [{ translateX: offset.value }] }));

    useEffect(() => {
        let pending = true;
        const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', enabled => {
            pending = false;
            setReduceMotion(enabled);
        });
        AccessibilityInfo.isReduceMotionEnabled().catch(() => true).then(enabled => {
            if (pending) setReduceMotion(enabled);
        });
        return () => { pending = false; sub.remove(); };
    }, []);

    useEffect(() => {
        offset.value = 0;
        const distance = contentWidth - width;
        if (!focused || reduceMotion || width <= 0 || distance <= 0) return;
        const timing = { duration: Math.max(1000, distance * 30), easing: Easing.linear };
        offset.value = withRepeat(withSequence(
            withDelay(1400, withTiming(-distance, timing)),
            withDelay(1400, withTiming(0, timing)),
        ), -1);
        return () => cancelAnimation(offset);
    }, [contentWidth, width, focused, reduceMotion, offset]);

    const style = { fontSize: 17, lineHeight: 24, color };
    if (reduceMotion) return <Text style={style}>{value}</Text>;

    // Measure unconstrained text without taking gestures away from the row.
    return (
        <ScrollView horizontal scrollEnabled={false} pointerEvents="none"
            style={{ flexGrow: 0 }} showsHorizontalScrollIndicator={false}
            onLayout={e => setWidth(e.nativeEvent.layout.width)}
            onContentSizeChange={setContentWidth}
        >
            <Animated.Text style={[style, animatedStyle]} numberOfLines={1}>{value}</Animated.Text>
        </ScrollView>
    );
}

export const ItemButton = memo((props: {
    title?: string,
    hint?: string,
    multiline?: boolean,
    marqueeHint?: boolean,
    onPress?: () => void,
    action?: () => Promise<void>,
    dangerZone?: boolean,
    leftIcon?: ImageSourcePropType,
    leftIconComponent?: any,
}) => {
    const theme = useTheme();
    const rtl = React.useContext(DirectionContext) === 'rtl';
    const { onPressIn, onPressOut, animatedStyle } = useAnimatedPressedInOut();

    const [loading, setLoading] = useState(false);

    const doAction = useCallback(() => {
        if (props.onPress) {
            props.onPress();
            return;
        }
        if (props.action) {
            setLoading(true);
            (async () => {
                try {
                    await props.action!();
                } finally {
                    setLoading(false);
                }
            })();
        }
    }, [props.onPress, props.action]);

    return (
        <Pressable
            style={{ width: '100%' }}
            accessibilityLabel={props.marqueeHint && props.hint && !loading ? [props.title, props.hint].join(', ') : undefined}
            onPress={doAction}
            onPressIn={onPressIn}
            onPressOut={onPressOut}
        >
            <Animated.View style={[
                {
                    flexDirection: 'row',
                    alignItems: 'center',
                    flexShrink: 1
                },
                animatedStyle
            ]}>
                <View style={{
                    alignItems: 'center', justifyContent: 'center',
                    flexDirection: 'row', flexGrow: 1, flexBasis: 0,
                    padding: 20
                }}>
                    <View style={{ flexGrow: 1, flexShrink: 1, flexDirection: 'row', alignItems: 'center' }}>
                        {props.leftIcon && (<Image style={{ height: 24, width: 24 }} source={props.leftIcon} />)}
                        {!!props.leftIconComponent && (
                            <View style={{ height: 24, width: 24, justifyContent: 'center', alignItems: 'center' }}>
                                {props.leftIconComponent}
                            </View>
                        )}
                        <Text
                            style={{
                                flexGrow: 1, flexShrink: 1,
                                fontSize: 17, lineHeight: 24,
                                fontWeight: props.dangerZone ? '500' : '600',
                                textAlignVertical: 'center',
                                color: props.dangerZone ? theme.accentRed : theme.textPrimary,
                                marginLeft: (props.leftIcon || props.leftIconComponent) ? 13 : 0,
                                paddingRight: 8,
                            }}
                            numberOfLines={props.multiline ? undefined : 1}
                            ellipsizeMode={'tail'}
                        >
                            {props.title}
                        </Text>
                    </View>
                    {props.hint && !loading && (
                        <View style={{
                            flexGrow: 0, flexShrink: 0, paddingLeft: 8,
                            maxWidth: props.multiline || props.marqueeHint ? '46%' : undefined,
                        }}>
                            {props.marqueeHint ? (
                                <MarqueeHint key={props.hint} value={props.hint} color={theme.textSecondary} />
                            ) : (
                                <Text style={{
                                    height: props.multiline ? undefined : 24, fontSize: 17,
                                    textAlignVertical: 'center', color: theme.textSecondary,
                                }}>
                                    {props.hint}
                                </Text>
                            )}
                        </View>
                    )}
                </View>
                {loading ? (
                    <PerfView style={{
                        marginRight: 20,
                        alignItems: 'center', justifyContent: 'center',
                        opacity: 1
                    }}>
                        <ActivityIndicator color={theme.textSecondary} size='small' />
                    </PerfView>
                ) : (

                    <Chevron
                        height={16} width={16}
                        style={{
                            height: 16, width: 16,
                            marginRight: 20,
                            transform: [{ rotate: rtl ? '90deg' : '-90deg' }]
                        }}
                    />
                )}
            </Animated.View>
        </Pressable>
    )
});