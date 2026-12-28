import { Linking } from 'react-native';

export function openSolanaPayment(signature: string, testnet: boolean) {
    const url = 'https://solscan.io/tx/' + encodeURIComponent(signature) + (testnet ? '?cluster=devnet' : '');
    Linking.openURL(url).catch(() => undefined);
}
