import React, { useCallback, useMemo, useState } from "react";
import { Platform, View, Text, Alert, Keyboard, KeyboardAvoidingView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ATextInput } from "../components/ATextInput";
import { LoadingIndicator } from "../components/LoadingIndicator";
import { RoundButton } from "../components/RoundButton";
import { contractFromPublicKey } from "../engine/contractFromPublicKey";
import { fragment } from "../fragment";
import { t } from "../i18n/t";
import { getAppState } from "../storage/appState";
import { leaveWhenFocused } from "./secure/transfer/transferCompletion";
import { WalletKeys } from "../storage/walletKeys";
import { backoff } from "../utils/time";
import { useTypedNavigation } from "../utils/useTypedNavigation";
import { fetchNfts } from "../engine/api/fetchNfts";
import { useKeysAuth } from "../components/secure/AuthWalletKeys";
import { useActionSheet } from "@expo/react-native-action-sheet";
import { fetchSeqno } from "../engine/api/fetchSeqno";
import { ScreenHeader } from "../components/ScreenHeader";
import { ItemButton } from "../components/ItemButton";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { useAccountLite, useClient4, useNetwork, useSelectedAccount, useSupport, useTheme, useWalletName } from "../engine/hooks";
import { beginCell, internal, storeMessage, external, Address, SendMode, toNano } from "@ton/core";
import { delay } from "teslabot";
import { useDeleteCurrentAccount } from "../engine/hooks/appstate/useDeleteCurrentAccount";
import { StatusBar } from "expo-status-bar";
import { useWalletVersion } from "../engine/hooks/useWalletVersion";
import { WalletContractV4, WalletContractV5R1 } from "@ton/ton";
import { useSpecialJetton } from "../engine/hooks/jettons/useSpecialJetton";

import IcDelete from '@assets/ic-delete-red.svg';
import IcCheckAddress from '@assets/ic-check-recipient.svg';
import IcSupport from '@assets/ic-support.svg';

export const DeleteAccountFragment = fragment(() => {
    const theme = useTheme();
    const network = useNetwork();
    const client = useClient4(network.isTestnet);
    const { showActionSheetWithOptions } = useActionSheet();
    const { shortWalletName } = useWalletName();
    const { onSupport } = useSupport();
    const tresuresAddress = Address.parse(
        network.isTestnet
            ? 'kQBicYUqh1j9Lnqv9ZhECm0XNPaB7_HcwoBb3AJnYYfqB8S1'
            : 'EQCt2mgAsbnGFKRhlLjiJvScCYbe4lqEHRMvIs-IR7T-1J6p'
    );
    const safeArea = useSafeAreaInsets();
    const navigation = useTypedNavigation();
    const authContext = useKeysAuth();
    const selected = useSelectedAccount();
    const account = useAccountLite(selected?.address);
    const walletVersion = useWalletVersion();
    const specialJetton = useSpecialJetton(selected?.address);
    const specialJettonBalance = specialJetton?.balance ?? 0n;

    const onAccountDeleted = useDeleteCurrentAccount();

    const [status, setStatus] = useState<'loading' | 'deleted'>();
    const [recipientString, setRecipientString] = useState(tresuresAddress.toString({ testOnly: network.isTestnet }));

    const invalidAddress = useMemo(() => {
        if (!recipientString) {
            return true;
        }
        if (recipientString.length >= 48) {
            try {
                Address.parse(recipientString);
            } catch {
                return true;
            }
        }
        return false;
    }, [recipientString]);

    const busy = React.useRef(false);
    const mounted = React.useRef(false);
    React.useLayoutEffect(() => {
        mounted.current = true;
        return () => { mounted.current = false; };
    }, []);

    const onDeleteAccount = useCallback(() => {
        if (!selected || !mounted.current || busy.current || !navigation.base.isFocused()) return;
        const isOriginal = () => {
            const state = getAppState();
            const current = state.addresses[state.selected];
            return mounted.current && !!current && current.address.equals(selected.address)
                && current.publicKey.equals(selected.publicKey);
        };
        if (!isOriginal()) return;
        busy.current = true;
        const reset = () => {
            busy.current = false;
            if (mounted.current) setStatus(undefined);
        };
        const whenFocused = (action: () => void) => {
            if (!mounted.current) return;
            leaveWhenFocused(navigation, () => {
                if (mounted.current && navigation.base.isFocused()) action();
            });
        };
        let ended = false;
        Keyboard.dismiss();

        backoff('delete_account', async () => {
            if (ended || !isOriginal()) {
                reset();
                return;
            }

            setStatus('loading');

            // Check if has nfts
            try {
                const nftsConnection = await fetchNfts(selected!.address.toString({ testOnly: network.isTestnet }), network.isTestnet);
                if (nftsConnection.items && nftsConnection.items.length > 0) {
                    Alert.alert(t('deleteAccount.error.hasNfts'));
                    ended = true;
                    reset();
                    return;
                }
            } catch {
                Alert.alert(t('deleteAccount.error.fetchingNfts'));
                ended = true;
                reset();
                return;
            }


            // Check for USDT jetton balance
            if (specialJettonBalance > BigInt(0)) {
                Alert.alert(t('deleteAccount.error.hasUSDTBalanceTitle'), t('deleteAccount.error.hasUSDTBalanceMessage'));
                ended = true;
                reset();
                return;
            }

            let targetAddress: {
                isBounceable: boolean;
                isTestOnly: boolean;
                address: Address;
            };
            try {
                targetAddress = Address.parseFriendly(recipientString);
            } catch (error) {
                Alert.alert(t('transfer.error.invalidAddress'));
                ended = true;
                reset();
                return;
            }

            // Check target
            const targetState = await backoff('transfer', async () => {
                let block = await backoff('transfer', () => client.getLastBlock());
                return backoff('transfer', () => client.getAccount(block.last.seqno, targetAddress.address))
            });

            const target = {
                isTestOnly: targetAddress.isTestOnly,
                address: targetAddress.address,
                balance: BigInt(targetState.account.balance.coins),
                active: targetState.account.state.type === 'active'
            };

            // Check if trying to send to testnet
            if (!network.isTestnet && target.isTestOnly) {
                let cont = await confirm('transfer.error.addressIsForTestnet');
                if (!cont) {
                    ended = true;
                    reset();
                    return;
                }
            }

            // Check if target is not active
            if (target.balance <= BigInt(0)) {
                let cont = await confirm('transfer.error.addressIsNotActive');
                if (!cont) {
                    ended = true;
                    reset();
                    return;
                }
            }

            // Read key
            let key: WalletKeys
            try {
                if (!isOriginal() || !navigation.base.isFocused()) return reset();
                key = await authContext.authenticate({ cancelable: true, selectedAccount: selected });
            } catch (e) {
                whenFocused(navigation.goBack);
                return;
            }

            if (ended || !isOriginal() || !key.keyPair.publicKey.equals(selected.publicKey)) {
                reset();
                return;
            }

            // Check if has at least 0.1 TON 
            if (account && account.balance || BigInt(0) > toNano('0.1')) {
                const contract = await contractFromPublicKey(selected!.publicKey, walletVersion, network.isTestnet);
                const isV5 = walletVersion === 'v5R1';

                // Check if same address
                if (target.address.equals(contract.address)) {
                    Alert.alert(t('transfer.error.sendingToYourself'));
                    reset();
                    return;
                }

                let scanned = (await client.getLastBlock()).last.seqno;
                if (!isOriginal()) return reset();
                const seqno = await fetchSeqno(client, scanned, selected.address);
                if (!isOriginal() || !contract.address.equals(selected.address)) return reset();

                // Create transfer all & dstr transfer
                const transferParams = {
                    seqno: seqno,
                    secretKey: key.keyPair.secretKey,
                    sendMode: SendMode.CARRY_ALL_REMAINING_BALANCE + SendMode.DESTROY_ACCOUNT_IF_ZERO, // Transfer full balance & dstr
                    messages: [internal({
                        to: target.address,
                        value: 0n,
                        bounce: false,
                    })]
                }

                const transfer = isV5
                    ? (contract as WalletContractV5R1).createTransfer(transferParams)
                    : (contract as WalletContractV4).createTransfer(transferParams);

                // Create external message
                let extMessage = external({
                    to: contract.address,
                    body: transfer,
                    init: seqno === 0 ? contract.init : undefined,
                });

                let msg = beginCell().store(storeMessage(extMessage)).endCell();

                if (!isOriginal() || !contract.address.equals(selected.address)) return reset();
                // Sending transaction
                const dispatched = await backoff('delete_account', async () => {
                    if (!isOriginal()) return false;
                    await client.sendMessage(msg.toBoc({ idx: false }));
                    return true;
                });
                if (!dispatched) return reset();

                // A destroyed wallet may have no account.last. Use the block's transaction cursor.
                const confirmed = async (head: number) => {
                    while (scanned < head && isOriginal()) {
                        const { shards } = await client.getBlock(scanned + 1);
                        for (const ref of shards.flatMap(shard => shard.transactions)) {
                            if (!Address.parse(ref.account).equals(selected.address)) continue;
                            if (!isOriginal()) return false;
                            const hash = Buffer.from(ref.hash, 'base64');
                            const [entry] = await client.getAccountTransactions(selected.address, BigInt(ref.lt), hash);
                            if (!isOriginal() || !entry) return false;
                            const { tx } = entry;
                            if (tx.lt !== BigInt(ref.lt) || !tx.hash().equals(hash)) throw Error('Invalid transaction cursor');
                            const { inMessage: input, description: d } = tx;
                            if (input?.info.type === 'external-in' && input.info.dest.equals(selected.address)
                                && input.body.equals(transfer) && d.type === 'generic' && !d.aborted
                                && d.actionPhase?.success && d.destroyed && tx.endStatus === 'non-existing') return true;
                        }
                        scanned++;
                    }
                    return false;
                };
                while (!ended && mounted.current) {
                    const deleted = await backoff('seqno', async () => {
                        if (!isOriginal()) return false;
                        const head = (await client.getLastBlock()).last.seqno;
                        if (!isOriginal() || head <= scanned) return false;
                        return await fetchSeqno(client, head, selected.address) === 0 && await confirmed(head);
                    });
                    if (!isOriginal()) return reset();
                    if (deleted) {
                        setStatus('deleted');
                        ended = true;
                        // Keep the PIN and wallet available until AppAuth has left normally.
                        setTimeout(() => whenFocused(() => {
                            if (isOriginal()) onAccountDeleted();
                            else navigation.goBack();
                        }), 2000);
                        break;
                    }
                    await delay(2000);
                }
            } else {
                Alert.alert(t('transfer.error.notEnoughCoins'));
                ended = true;
                reset();
                return;
            }
        });
    }, [recipientString, account, onAccountDeleted, selected, navigation, authContext, client, network.isTestnet, specialJettonBalance, walletVersion]);

    const onContinue = useCallback(() => {
        if (busy.current) return;
        let handled = false;
        const options = [t('common.cancel'), t('deleteAccount.action')];
        const destructiveButtonIndex = 1;
        const cancelButtonIndex = 0;

        showActionSheetWithOptions({
            title: t('deleteAccount.confirm.title'),
            message: t('deleteAccount.confirm.message'),
            options,
            destructiveButtonIndex,
            cancelButtonIndex,
        }, (selectedIndex?: number) => {
            if (handled) return;
            handled = true;
            switch (selectedIndex) {
                case 1:
                    // Create new wallet
                    onDeleteAccount();
                    break;
                case cancelButtonIndex:
                // Canceled
                default:
                    break;
            }
        });
    }, [onDeleteAccount]);

    return (
        <View style={{
            flex: 1,
            paddingTop: Platform.OS === 'android' ? safeArea.top : undefined,
        }}>
            <StatusBar style={Platform.select({
                android: theme.style === 'dark' ? 'light' : 'dark',
                ios: 'light'
            })} />
            <ScreenHeader
                title={t('settings.deleteWallet')}
                onBackPressed={navigation.goBack}
                style={{ paddingLeft: 16 }}
            />
            <View style={{ flexGrow: 1, paddingHorizontal: 16, marginTop: 16 }}>
                <View style={{
                    backgroundColor: 'rgba(255, 65, 92, 0.10)',
                    borderRadius: 20, padding: 20,
                    marginBottom: 16
                }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <IcDelete width={24} height={24} color={theme.accentRed} />
                        <Text style={{
                            fontSize: 17, lineHeight: 24,
                            marginLeft: 12,
                            fontWeight: '600',
                            color: theme.accentRed,
                        }}>
                            {t('common.attention')}
                        </Text>
                    </View>
                    <Text style={{
                        fontSize: 15, lineHeight: 20,
                        fontWeight: '400',
                        color: theme.accentRed,
                    }}>
                        {t('logout.logoutDescription')}
                    </Text>
                </View>

                <View style={{
                    marginBottom: 16,
                    backgroundColor: theme.surfaceOnElevation,
                    borderRadius: 20,
                    padding: 20,
                }}>
                    <View style={{ flexDirection: 'row', marginBottom: 12 }}>
                        <IcCheckAddress width={24} height={24} color={theme.accentRed} />
                        <Text style={{
                            fontWeight: '600',
                            fontSize: 17, lineHeight: 24,
                            color: theme.textPrimary,
                            marginLeft: 12,
                        }}>
                            {`${t('deleteAccount.checkRecipient')}`}
                        </Text>
                    </View>
                    <View style={{
                        backgroundColor: theme.backgroundPrimary,
                        paddingVertical: 20,
                        width: '100%', borderRadius: 20,
                        flexGrow: 1,
                    }}>
                        <View style={{ paddingHorizontal: 6 }}>
                            <ATextInput
                                value={recipientString}
                                onValueChange={(newVal) => setRecipientString(newVal.trim())}
                                keyboardType={'ascii-capable'}
                                multiline
                                autoCorrect={false}
                                autoComplete={'off'}
                                textContentType={'none'}
                                style={{
                                    paddingHorizontal: 10,
                                }}
                                inputStyle={{
                                    fontSize: 17,
                                    fontWeight: '400', color: theme.textPrimary,
                                }}
                                label={t('common.recipientAddress')}
                                blurOnSubmit={true}
                            />
                        </View>
                    </View>
                    {!!invalidAddress && (
                        <Animated.View entering={FadeIn} exiting={FadeOut}>
                            <Text style={{
                                color: theme.accentRed,
                                fontSize: 13,
                                lineHeight: 18,
                                marginTop: 4,
                                marginLeft: 16,
                                fontWeight: '400'
                            }}>
                                {t('transfer.error.invalidAddress')}
                            </Text>
                        </Animated.View>
                    )}
                    <Text style={{
                        fontSize: 13, lineHeight: 18,
                        fontWeight: '400',
                        color: theme.textSecondary, marginTop: 4, marginLeft: 16
                    }}>
                        {t('deleteAccount.checkRecipientDescription')}
                    </Text>
                </View>
                <View style={{
                    backgroundColor: theme.surfaceOnElevation,
                    borderRadius: 20,
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <ItemButton
                        leftIconComponent={<IcSupport width={24} height={24} />}
                        title={t('settings.support.title')}
                        onPress={onSupport}
                    />
                </View>
            </View>
            <View style={{ flexGrow: 1 }} />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'position' : undefined}
                style={{ marginHorizontal: 16, marginTop: 16, marginBottom: safeArea.bottom }}
                keyboardVerticalOffset={Platform.OS === 'ios' ? safeArea.top + 32 : 0}
            >
                <RoundButton
                    title={t('settings.deleteWalletWithName', { name: shortWalletName })}
                    onPress={onContinue}
                    display={'default'}
                    style={{ marginBottom: 16 }}
                />
            </KeyboardAvoidingView>
            {!!status && (status === 'deleted' || status === 'loading') && (
                <View style={{ position: 'absolute', top: 0, left: 0, bottom: 0, right: 0, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.2)' }}>
                    <View style={{ backgroundColor: theme.surfaceOnBg, padding: 16, borderRadius: 16 }}>
                        <LoadingIndicator simple />
                        {status === 'deleted' && (
                            <Text style={{ color: theme.textPrimary }}>
                                {t('deleteAccount.complete')}
                            </Text>
                        )}
                    </View>
                </View>
            )}
        </View>
    );
});
