import * as React from 'react';
import { Alert, Platform, Text, View } from 'react-native';
import { beginCell, Cell, safeSign } from '@ton/core';
import { RoundButton } from '../../components/RoundButton';
import { fragment } from '../../fragment';
import { t } from '../../i18n/t';
import { WalletKeys } from '../../storage/walletKeys';
import { useTypedNavigation } from '../../utils/useTypedNavigation';
import { useKeysAuth } from '../../components/secure/AuthWalletKeys';
import { useTheme } from '../../engine/hooks';
import { useCallback, useEffect, useState } from 'react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { StatusBar } from 'expo-status-bar';
import { getCurrentAddress } from '../../storage/appState';
import { useParams } from '../../utils/useParams';
import { isOwnerSelected, leaveWhenFocused, TransferCallback, TransferRequest, TransferRequestGuard, transferRequestKey } from './transfer/transferRequest';

export type SignFragmentParams = {
    textCell: Cell,
    payloadCell: Cell,
    text: string,
    request: TransferRequest,
    callback: TransferCallback,
    name: string
}

// The injected ton-x client still uses this screen.
export const SignFragment = fragment(() => {
    const { request } = useParams<SignFragmentParams>();

    // React Navigation can reuse the route for another request.
    return <SignRequest key={transferRequestKey(request)} />;
});

const SignRequest = () => {
    const theme = useTheme();
    const authContext = useKeysAuth();
    const navigation = useTypedNavigation();
    const params = useParams<SignFragmentParams>();
    const [guard] = useState(() => new TransferRequestGuard({
        isCurrentDocument: params.request.isCurrentDocument,
        isOwner: () => isOwnerSelected(params.request),
        answer: params.callback,
        remove: () => { },
        leave: (refused) => {
            if (refused) {
                Alert.alert(t('products.transactionRequest.wrongFrom'));
            }
            leaveWhenFocused(navigation);
        }
    }));
    useEffect(() => () => guard.close(), []);
    const approve = useCallback(async () => {
        if (!guard.start()) {
            return;
        }

        // Read key
        let walletKeys: WalletKeys;
        try {
            walletKeys = await authContext.authenticate({ cancelable: true, selectedAccount: getCurrentAddress() });
        } catch (e) {
            if (!guard.closed) {
                leaveWhenFocused(navigation);
            }
            return;
        }

        // The screen may be closed or another account selected by now
        if (!guard.canSend()) {
            return;
        }

        // Signing
        const data = beginCell()
            .storeRef(params.textCell)
            .storeRef(params.payloadCell)
            .endCell();
        const signed = safeSign(data, walletKeys.keyPair.secretKey);

        // Callback
        guard.answer(true, beginCell().storeBuffer(signed).endCell());

        // Go back
        leaveWhenFocused(navigation);
    }, []);

    return (
        <>
            <StatusBar style={Platform.select({ android: theme.style === 'dark' ? 'light' : 'dark' })} />
            <ScreenHeader
                title={t('sign.title')}
                onClosePressed={navigation.goBack}
            />

            <View style={{ flexGrow: 1, flexBasis: 0, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 28, marginHorizontal: 32, textAlign: 'center', color: theme.textPrimary, marginBottom: 8, fontWeight: '500' }}>{params.name}</Text>
                <Text style={{ fontSize: 18, marginHorizontal: 32, textAlign: 'center', color: theme.textPrimary, marginBottom: 32 }}>{t('sign.message')}</Text>
                <Text style={{ fontSize: 18, marginHorizontal: 32, textAlign: 'center', color: theme.textPrimary, marginBottom: 32 }}>{params.text}</Text>
                <Text style={{ fontSize: 18, marginHorizontal: 32, textAlign: 'center', color: theme.textSecondary, marginBottom: 32 }}>{t('sign.hint')}</Text>
                <RoundButton title={t('sign.action')} action={approve} size="large" style={{ width: 200 }} />
            </View>
        </>
    );
};