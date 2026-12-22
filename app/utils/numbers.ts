import { getNumberFormatSettings } from "react-native-localize";

export function formatNum(value: string) {
    const { decimalSeparator } = getNumberFormatSettings();
    const parts = value.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return parts.join(decimalSeparator === ',' ? ',' : '.');
}
