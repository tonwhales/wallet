import React, { useEffect, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useActionSheet } from "@expo/react-native-action-sheet";
import { Typography } from "../styles";
import { bridgeExample, bridgeSources, BridgeSource, BridgeTarget, fetchSolanaBridgeQuote } from "../../engine/api/solana/fetchSolanaBridgeQuote";
import { useTheme } from "../../engine/hooks";
import { t } from "../../i18n/t";
import { warn } from "../../utils/log";
import { openWithInApp } from "../../utils/openWithInApp";

type Quote = Awaited<ReturnType<typeof fetchSolanaBridgeQuote>> & { network: string, input: string };

export function SolanaBridgePreview({ target, onResult }: { target: BridgeTarget, onResult: () => void }) {
    const theme = useTheme();
    const linkColor = theme.style === 'dark' ? theme.accentBlue : theme.accent;
    const { showActionSheetWithOptions } = useActionSheet();
    const [state, setState] = useState<'idle' | 'loading' | 'error' | Quote>('idle');
    const [request, setRequest] = useState<{ source: BridgeSource } | null>(null);
    const revealed = useRef(false);
    const opening = useRef(false);

    function revealResult() {
        if (revealed.current) return;
        revealed.current = true;
        onResult();
    }

    useEffect(() => {
        if (!request) return;
        const controller = new AbortController();
        const { signal } = controller;
        fetchSolanaBridgeQuote(request.source, target, signal)
            .then(quote => {
                if (!signal.aborted) setState({ ...quote, network: request.source.name, input: bridgeExample(request.source).label });
            })
            .catch((error: unknown) => {
                if (signal.aborted) return;
                // Keep request headers, payloads and provider responses out of logs.
                const kind = error instanceof Error ? error.name : 'Unknown';
                warn(`Solana bridge quote failed (${request.source.name} → ${target}, ${kind})`);
                setState('error');
            });
        return () => controller.abort();
    }, [request, target]);

    useEffect(() => {
        if (typeof state !== 'object') return;
        const timer = setTimeout(() => setState('idle'), Math.max(0, state.expiresAt - Date.now()));
        return () => clearTimeout(timer);
    }, [state]);

    function chooseNetwork() {
        const sources = bridgeSources.filter(source => target === 'USDC' || source.slug !== 'evm-56');
        const options = sources.map(source => source.name + ' · ' + bridgeExample(source).label);
        showActionSheetWithOptions({
            options: [...options, t('common.cancel')],
            cancelButtonIndex: options.length,
            title: t('receive.bridge.source'),
            message: t('receive.bridge.privacy')
        }, index => {
            const source = index === undefined ? undefined : sources[index];
            if (!source) return;
            revealed.current = false;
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
                <Text onLayout={revealResult} accessibilityRole="alert" style={[Typography.regular15_20, { color: theme.textPrimary }]}>
                    {t('receive.bridge.error')}
                </Text>
            )}
            {typeof state === 'object' && state.expiresAt > Date.now() && (
                <View onLayout={revealResult} style={{ padding: 16, borderRadius: 20, backgroundColor: theme.surfaceOnElevation, gap: 8 }}>
                    <Text accessibilityLiveRegion="polite" style={[Typography.semiBold15_20, { color: theme.textPrimary }]}>
                        {t('receive.bridge.estimate', { input: state.input, network: state.network, minimum: state.minimum })}
                    </Text>
                    <Text style={[Typography.regular15_20, { color: theme.textPrimary }]}>
                        {state.sourceFee === null
                            ? t('receive.bridge.bnbFees', { symbol: state.sourceSymbol })
                            : t('receive.bridge.fees', { extra: state.sourceFee })}
                    </Text>
                    <Text style={[Typography.regular15_20, { color: theme.textPrimary }]}>
                        {t('receive.bridge.review')}
                    </Text>
                    <Pressable accessibilityRole="link" onPress={async () => {
                        if (opening.current) return;
                        if (state.expiresAt <= Date.now()) return setState('idle');
                        opening.current = true;
                        try {
                            await openWithInApp(state.url);
                        } finally {
                            opening.current = false;
                        }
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
