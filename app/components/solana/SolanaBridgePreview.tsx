import React, { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useActionSheet } from "@expo/react-native-action-sheet";
import { Typography } from "../styles";
import { bridgeSources, BridgeSource, BridgeTarget, fetchSolanaBridgeQuote } from "../../engine/api/solana/fetchSolanaBridgeQuote";
import { useTheme } from "../../engine/hooks";
import { t } from "../../i18n/t";
import { openWithInApp } from "../../utils/openWithInApp";

type Quote = Awaited<ReturnType<typeof fetchSolanaBridgeQuote>> & { network: string };

export function SolanaBridgePreview({ target, onResult }: { target: BridgeTarget, onResult: () => void }) {
    const theme = useTheme();
    const linkColor = theme.style === 'dark' ? theme.accentBlue : theme.accent;
    const { showActionSheetWithOptions } = useActionSheet();
    const [state, setState] = useState<'idle' | 'loading' | 'error' | Quote>('idle');
    const [request, setRequest] = useState<{ source: BridgeSource } | null>(null);

    useEffect(() => {
        if (!request) return;
        const controller = new AbortController();
        const { signal } = controller;
        fetchSolanaBridgeQuote(request.source, target, signal)
            .then(quote => {
                if (!signal.aborted) setState({ ...quote, network: request.source.name });
            })
            .catch(() => {
                if (!signal.aborted) setState('error');
            });
        return () => controller.abort();
    }, [request, target]);

    useEffect(() => {
        if (typeof state !== 'object') return;
        const timer = setTimeout(() => setState('idle'), Math.max(0, state.expiresAt - Date.now()));
        return () => clearTimeout(timer);
    }, [state]);

    function chooseNetwork() {
        const options = bridgeSources.map(source => source.name);
        showActionSheetWithOptions({
            options: [...options, t('common.cancel')],
            cancelButtonIndex: options.length,
            title: t('receive.bridge.source'),
            message: t('receive.bridge.privacy')
        }, index => {
            const source = index === undefined ? undefined : bridgeSources[index];
            if (!source) return;
            setState('loading');
            setRequest({ source });
        });
    }

    return (
        <View style={{ marginHorizontal: 32, marginVertical: 12, gap: 8 }}>
            <Pressable accessibilityRole="button" disabled={state === 'loading'} onPress={chooseNetwork}>
                <Text style={[Typography.semiBold15_20, { color: linkColor, textAlign: 'center', paddingVertical: 12 }]}>
                    {state === 'loading' ? t('receive.bridge.loading') : t('receive.bridge.preview', { target })}
                </Text>
            </Pressable>
            {state === 'error' && (
                <Text onLayout={onResult} accessibilityRole="alert" style={[Typography.regular15_20, { color: theme.textPrimary }]}>
                    {t('receive.bridge.error')}
                </Text>
            )}
            {typeof state === 'object' && state.expiresAt > Date.now() && (
                <View onLayout={onResult} style={{ padding: 16, borderRadius: 20, backgroundColor: theme.surfaceOnElevation, gap: 8 }}>
                    <Text accessibilityLiveRegion="polite" style={[Typography.semiBold15_20, { color: theme.textPrimary }]}>
                        {t('receive.bridge.estimate', { network: state.network, minimum: state.minimum })}
                    </Text>
                    <Text style={[Typography.regular15_20, { color: theme.textPrimary }]}>
                        {t('receive.bridge.fees', { extra: state.sourceFee })}
                    </Text>
                    <Text style={[Typography.regular15_20, { color: theme.textPrimary }]}>
                        {t('receive.bridge.review')}
                    </Text>
                    <Pressable accessibilityRole="link" onPress={() => {
                        if (state.expiresAt <= Date.now()) return setState('idle');
                        openWithInApp(state.url);
                    }}>
                        <Text style={[Typography.semiBold15_20, { color: linkColor, paddingVertical: 12 }]}>
                            {t('receive.bridge.open')}
                        </Text>
                    </Pressable>
                </View>
            )}
        </View>
    );
}
