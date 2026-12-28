import { parseTransactionInstructions } from "../../../utils/solana/parseInstructions";
import { useRegisterPendingSolana, useSolanaClients, useSolanaSelectedAccount, useTheme } from "../../../engine/hooks";
import { useKeysAuth } from "../../../components/secure/AuthWalletKeys";
import { useSolanaSubmission } from "../transfer/useSolanaSubmission";
import { PublicKey, Transaction, VersionedTransaction } from "@solana/web3.js";
import { ScrollView, View } from "react-native";
import { TransferInstructionView } from "../../solana/transfer/components/TransferInstructionView";
import { RoundButton } from "../../../components/RoundButton";
import { signAndSendSolanaTransaction, signAndSendSolanaVersionedTransaction } from "../utils/signAndSendSolanaTransaction";
import { t } from "../../../i18n/t";
import { SolanaTransferFees } from "../../solana/transfer/components/SolanaTransferFees";
import { SolanaTransactionAppHeader } from "../transfer/SolanaTransactionAppHeader";
import { SolanaOrderApp } from "../ops/Order";
import { warn } from "../../../utils/log";

type TransferInstructionsProps = {
    instructions: ReturnType<typeof parseTransactionInstructions>;
    callback?: (ok: boolean, signature: string | null, uncertain?: boolean) => void;
    app?: SolanaOrderApp;
} & (
        | { transaction: Transaction; isVersioned: false }
        | { transaction: VersionedTransaction; isVersioned: true }
    );

export const TransferInstructions = (params: TransferInstructionsProps) => {
    const theme = useTheme();
    const solanaClients = useSolanaClients();
    const authContext = useKeysAuth();
    const solanaAddress = useSolanaSelectedAccount()!;
    const { transaction, instructions, callback, isVersioned } = params;

    // Set fee payer for legacy transactions only
    if (!isVersioned && !transaction.feePayer) {
        try {
            transaction.feePayer = new PublicKey(solanaAddress);
        } catch {
            warn('Invalid fee payer');
        }
    }

    const registerPending = useRegisterPendingSolana(solanaAddress);

    const submit = useSolanaSubmission(callback);
    const doSend = () => submit(
        () => isVersioned
            ? signAndSendSolanaVersionedTransaction({ solanaClients, theme, authContext, transaction })
            : signAndSendSolanaTransaction({ solanaClients, theme, authContext, transaction }),
        pending => registerPending({ ...pending, id: pending.base58Signature })
    );

    return (
        <View style={{ flexGrow: 1 }}>
            <ScrollView
                style={{ flexGrow: 1, flexBasis: 0, alignSelf: 'stretch' }}
                contentContainerStyle={{ alignItems: 'center', paddingHorizontal: 16 }}
                contentInsetAdjustmentBehavior="never"
                keyboardShouldPersistTaps="always"
                keyboardDismissMode="none"
                automaticallyAdjustContentInsets={false}
                alwaysBounceVertical={false}
            >
                <View style={{ flexGrow: 1, flexBasis: 0, alignSelf: 'stretch', flexDirection: 'column', gap: 16 }}>
                    {params.app && <SolanaTransactionAppHeader order={params.app} />}
                    {instructions.map((instruction, index) => (
                        <TransferInstructionView
                            key={index}
                            instruction={instruction}
                            owner={solanaAddress}
                        />
                    ))}
                    <SolanaTransferFees tx={transaction} />
                    <View style={{ height: 54 }} />
                </View>
            </ScrollView>
            <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
                <RoundButton
                    title={t('common.confirm')}
                    action={doSend}
                />
            </View>
        </View>
    );
}
