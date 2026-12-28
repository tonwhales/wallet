import * as React from 'react';
import { useRoute } from '@react-navigation/native';
import { useTypedNavigation } from "../../../utils/useTypedNavigation";
import { WalletKeys } from '../../../storage/walletKeys';
import { fragment } from '../../../fragment';
import { warn } from '../../../utils/log';
import { Base64, SIGN_DATA_ERROR_CODES, WalletResponse, WalletResponseError } from '@tonconnect/protocol';
import { useParams } from '../../../utils/useParams';
import { sendTonConnectResponse } from '../../../engine/api/sendTonConnectResponse';
import { useKeysAuth } from '../../../components/secure/AuthWalletKeys';
import { useTheme } from '../../../engine/hooks';
import { useRemovePendingRequest } from '../../../engine/hooks/dapps/useUpdatePendingRequests';
import { getIsTestnet } from '../../../engine/state/network';
import { matchesSignDataTarget } from '../../../engine/tonconnect/signDataTarget';
import { findRequestSigner } from '../../../engine/tonconnect/requestOwner';
import { memo, useCallback, useEffect, useMemo, useRef } from 'react';
import { createCellHash, createTextBinaryHash } from '../../../engine/tonconnect/utils';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useToaster } from '../../../components/toast/ToastProvider';
import { t } from '../../../i18n/t';
import { PreparedConnectSignRequest } from '../../../engine/hooks/dapps/usePrepareConnectSignRequest';
import { extractDomain } from '../../../engine/utils/extractDomain';
import nacl from 'tweetnacl';
import { Platform, ScrollView, View, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ScreenHeader } from '../../../components/ScreenHeader';
import { WImage } from '../../../components/WImage';
import { RoundButton } from '../../../components/RoundButton';
import { Image } from 'expo-image';

import { Typography } from '../../../components/styles';

export type TonConnectSignProps = { data: PreparedConnectSignRequest, callback?: (response: WalletResponse<'signData'>) => void }

export const TonConnectSignFragment = fragment(() => {
    const { callback, data } = useParams<TonConnectSignProps>();

    // React Navigation can reuse the route for another request.
    const requestKey = JSON.stringify([data.owner?.account, data.owner?.sessionPublicKey, data.request.from, data.app.url, data.request.id]);
    return <SignStateLoader key={requestKey} callback={callback} data={data} />;
});

const SignStateLoader = memo(({ data, callback }: { callback?: (response: WalletResponse<'signData'>) => void, data: PreparedConnectSignRequest }) => {
    const theme = useTheme();
    const safeArea = useSafeAreaInsets();
    const navigation = useTypedNavigation();
    const route = useRoute();
    const authContext = useKeysAuth();
    const toaster = useToaster();
    const toastMargin = safeArea.bottom + 56 + 48;
    const { request, sessionCrypto, app, owner } = data;
    const { id, from: clientSessionId, params: [payload] } = request;
    const removePendingRequest = useRemovePendingRequest();
    // The same value that approve signs. The name of the app is only what the app calls itself
    const signingDomain = useMemo(() => {
        try {
            return extractDomain(app.url);
        } catch {
            return null;
        }
    }, [app.url]);

    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const active = useRef(true);
    const approving = useRef(false);
    const answered = useRef(false);
    const closePending = useRef(false);

    const closeIfFocused = useCallback(() => {
        if (active.current && closePending.current && navigation.base.isFocused()) {
            active.current = false;
            navigation.goBack();
        }
    }, [navigation]);

    // A session lock may cover this route while a response is in flight.
    // Never pop the lock or a different modal on behalf of this request.
    useEffect(() => navigation.base.addListener('focus', closeIfFocused), [navigation, closeIfFocused]);

    const onCancel = useCallback(() => {
        closePending.current = true;
        closeIfFocused();
    }, [closeIfFocused]);

    const approve = useCallback(async () => {
        if (!active.current || approving.current || answered.current || closePending.current || !navigation.base.isFocused()) {
            return;
        }
        approving.current = true;
        // Only the account the request was made to may sign, whichever one is selected now.
        // Without it the request is rejected when the screen closes.
        const refuse = () => {
            toaster.show({
                type: 'error',
                message: t('products.tonConnect.errors.unknown'),
                marginBottom: toastMargin
            });
            onCancel();
        };
        try {
            const acc = findRequestSigner(owner, clientSessionId, app.url);
            if (!acc || !signingDomain || !matchesSignDataTarget(payload, acc.address, getIsTestnet())) {
                refuse();
                return;
            }
            const parsedAddr = acc.address;
            const domain = signingDomain;

            // Sign
            let walletKeys: WalletKeys;
            try {
                walletKeys = await authContext.authenticate({
                    cancelable: true,
                    backgroundColor: theme.elevation,
                    containerStyle: { paddingBottom: safeArea.bottom + 56 },
                    selectedAccount: acc
                });
            } catch {
                warn('Failed to load wallet keys');
                return;
            }

            // The user may have finished the explicit approval while AppAuth
            // covers the sheet. A removed request must never resume.
            if (!active.current || closePending.current) {
                return;
            }
            const state = navigation.base.getState();
            const current = state.routes.find((item: { key: string }) => item.key === route.key);
            if (current?.params?.data !== data) {
                return;
            }
            const coveredByLock = state.routes[state.index]?.name === 'AppAuth'
                && state.routes[state.index - 1]?.key === route.key;
            if (!navigation.base.isFocused() && !coveredByLock) {
                return;
            }

            // The app may have been disconnected or the account removed in the meantime
            const currentSigner = findRequestSigner(owner, clientSessionId, app.url);
            if (!currentSigner || !currentSigner.address.equals(parsedAddr)
                || !matchesSignDataTarget(payload, parsedAddr, getIsTestnet())) {
                refuse();
                return;
            }

            // Date the signature by the approval: the PIN pad may have been open for a while
            const timestamp = Math.floor(Date.now() / 1000);
            const finalHash = (payload.type === 'cell')
                ? createCellHash(payload, parsedAddr, domain, timestamp)
                : createTextBinaryHash(payload, parsedAddr, domain, timestamp);

            const signed = nacl.sign.detached(
                new Uint8Array(finalHash),
                new Uint8Array(walletKeys.keyPair.secretKey),
            );

            const response = {
                id,
                result: {
                    signature: Base64.encode(signed),
                    timestamp,
                    address: parsedAddr.toRawString(),
                    domain,
                    payload
                },
            }

            // Claim the response before either delivery path can unmount the screen.
            answered.current = true;
            if (callback) {
                callback(response as unknown as WalletResponse<'signData'>);
            } else {
                await sendTonConnectResponse({ response, sessionCrypto, clientSessionId });
            }
        } catch {
            if (!active.current) {
                return;
            }
            // Show user error toast
            toaster.show({
                type: 'error',
                message: t('products.tonConnect.errors.unknown'),
                marginBottom: toastMargin
            });

            warn('Failed to approve');
        } finally {
            approving.current = false;
            if (answered.current && active.current) {
                closePending.current = true;
                timerRef.current = setTimeout(closeIfFocused, 50);
            }
        }
    }, [toaster, theme, authContext, callback, owner, data, id, navigation, route.key,
        app.url, signingDomain, payload, sessionCrypto, clientSessionId, safeArea.bottom, toastMargin, closeIfFocused, onCancel]);

    useEffect(() => {
        return () => {
            active.current = false;
            if (timerRef.current !== null) {
                clearTimeout(timerRef.current);
            }
            if (owner && clientSessionId) {
                removePendingRequest(owner.account, { from: clientSessionId, id });
            }

            if (answered.current) {
                return;
            }

            if (callback) {
                callback({
                    id: request.id,
                    error: {
                        code: SIGN_DATA_ERROR_CODES.USER_REJECTS_ERROR,
                        message: 'Canceled by the user'
                    }
                });
            } else {
                const response: WalletResponseError<'signData'> = {
                    error: {
                        code: SIGN_DATA_ERROR_CODES.USER_REJECTS_ERROR,
                        message: 'Canceled by the user'
                    },
                    id
                };
                sendTonConnectResponse({ response, sessionCrypto, clientSessionId });
            }
        }
    }, []);

    const renderPayloadData = useCallback((title: string, body?: string) => {
        if (!body) return null
        return (
            <>
                <Text style={[{ color: theme.textPrimary }, Typography.semiBold15_20]}>
                    {title}:
                </Text>
                <Text style={[{ color: theme.textPrimary, opacity: 0.7 }, Typography.medium15_20]}>
                    {body}
                </Text>
            </>
        )
    }, [theme])

    return (
        <View style={[
            { flexGrow: 1 },
            Platform.select({
                android: {
                    backgroundColor: theme.backgroundPrimary,
                    paddingTop: safeArea.top
                },
                ios: { backgroundColor: theme.elevation }
            })
        ]}>
            <StatusBar style={Platform.select({ android: theme.style === 'dark' ? 'light' : 'dark', ios: 'light' })} />
            <ScreenHeader
                onClosePressed={onCancel}
                onBackPressed={!onCancel ? navigation.goBack : undefined}
                title={t('sign.title')}
            />
            <View style={[
                {
                    flexGrow: 1,
                    paddingHorizontal: 16,
                    paddingBottom: safeArea.bottom + 16
                },
                Platform.select({
                    ios: { backgroundColor: theme.elevation },
                    android: { backgroundColor: theme.backgroundPrimary }
                })
            ]}>
                <View style={{ marginTop: 16, gap: 16, flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{
                        borderRadius: 20,
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexDirection: 'row'
                    }}>
                        <WImage
                            height={56}
                            width={56}
                            src={app.iconUrl}
                            borderRadius={16}
                        />
                    </View>
                    <View style={{ flex: 1, gap: 8 }}>
                        <Text style={[
                            { color: theme.textPrimary },
                            Typography.semiBold20_28
                        ]}>
                            {app.name}
                        </Text>
                        {/* Wraps instead of being cut: the end of a domain matters most */}
                        {!!signingDomain && (
                            <Text style={[
                                { color: theme.textPrimary },
                                Typography.medium15_20
                            ]}>
                                {signingDomain}
                            </Text>
                        )}
                        <Text style={[
                            { color: theme.textPrimary },
                            Typography.regular15_20
                        ]}>
                            {t('sign.message')}
                        </Text>
                    </View>
                </View>
                {!!owner?.account && (
                    <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
                        <Text style={[Typography.medium15_20, { color: theme.textPrimary }]}>
                            {t('common.wallet')}
                        </Text>
                        <Text numberOfLines={1} ellipsizeMode="middle"
                            style={[Typography.regular15_20, { flex: 1, color: theme.textPrimary }]}>
                            {owner.account}
                        </Text>
                    </View>
                )}
                {payload.type === 'text' ? (
                    <ScrollView
                        style={{ flexBasis: 0, marginVertical: 16, borderRadius: 20, backgroundColor: theme.surfaceOnElevation, padding: 16 }}
                        showsVerticalScrollIndicator={true}
                        contentContainerStyle={{ gap: 16 }}
                    >
                        <Text style={[{ color: theme.textPrimary }, Typography.medium15_20]}>
                            {payload.text}
                        </Text>
                    </ScrollView>
                ) : (
                    <ScrollView
                        style={{ flexBasis: 0, marginVertical: 16, borderRadius: 20, backgroundColor: theme.surfaceOnElevation, padding: 16 }}
                        showsVerticalScrollIndicator={true}
                        contentContainerStyle={{ gap: 16 }}
                    >
                        {payload.type === 'binary' ? renderPayloadData(t('sign.binaryData'), payload?.bytes) :
                            <>
                                {renderPayloadData(t('sign.cellSchema'), payload?.schema)}
                                {renderPayloadData(t('sign.cellData'), payload?.cell)}
                            </>
                        }
                    </ScrollView>
                )}
                <View>
                    <View style={{ flexDirection: 'row', width: '100%', gap: 16, marginBottom: 16 }}>
                        <RoundButton
                            style={{ flex: 1 }}
                            display={'secondary'}
                            disabled={!onCancel}
                            title={t('common.cancel')}
                            onPress={onCancel}
                        />
                        <RoundButton
                            style={{ flex: 1 }}
                            title={t('sign.action')}
                            action={approve}
                        />
                    </View>
                </View>
            </View>
        </View >
    )
});