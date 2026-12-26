import { getNumberFormatSettings } from "react-native-localize";
import { formatNum } from "./numbers";

export const PrimaryCurrency = {
  Usd: 'USD',
  Eur: 'EUR',
  Rub: 'RUB',
  Gbp: 'GBP',
  Chf: 'CHF',
  Cny: 'CNY',
  Krw: 'KRW',
  Idr: 'IDR',
  Inr: 'INR',
  Jpy: 'JPY',
} as const;

export const CurrencySymbols: { [key: string]: { symbol: string, end?: boolean } } = {
  [PrimaryCurrency.Usd]: { symbol: '$', end: true },
  [PrimaryCurrency.Eur]: { symbol: '€', end: true },
  [PrimaryCurrency.Rub]: { symbol: '₽', end: true },
  [PrimaryCurrency.Gbp]: { symbol: '£', end: true },
  [PrimaryCurrency.Chf]: { symbol: '₣', end: true },
  [PrimaryCurrency.Cny]: { symbol: '¥', end: true },
  [PrimaryCurrency.Krw]: { symbol: '₩', end: true },
  [PrimaryCurrency.Idr]: { symbol: 'Rp', end: true },
  [PrimaryCurrency.Inr]: { symbol: '₹', end: true },
  [PrimaryCurrency.Jpy]: { symbol: '¥', end: true },
};

// Display-only symbol for the native TON-chain coin. "Toncoin" (ticker TON) was
// rebranded to "Gram" (GRAM), effective 2026-06-15; the TON network/chain name is
// unchanged. Internal codes/discriminators stay 'ton'/'TON' — this is purely what
// the user sees as the native-coin suffix/symbol.
export const NATIVE_DISPLAY_SYMBOL = 'GRAM';

// Maps an internal coin ticker to what the user should see ('TON' -> 'GRAM', no-op otherwise)
export function getCoinDisplaySymbol(symbol: string | null | undefined): string {
  if (symbol === 'TON') {
    return NATIVE_DISPLAY_SYMBOL;
  }
  return symbol ?? '';
}

export function formatAmount(amount: string) {
  const { decimalSeparator } = getNumberFormatSettings();
  return amount.replace('.', decimalSeparator);
}

export function formatInputAmount(
  raw: string,
  decimals: number,
  formatting?: {
    skipFormattingReal?: boolean,
    skipFormattingDecimals?: boolean,
    trimSeparator?: boolean,
  },
  previousRaw?: string,
) {
  // Check for deleted char being space
  if (!!previousRaw) {
    const charsChanged = previousRaw.length - raw.length;

    if (charsChanged === 1) {
      // finding deleted char and checking if it was space, if so, deleting one more char
      let charIndex;
      const deletedChar = previousRaw.split('').find((char, index) => {
        if (char !== raw[index]) {
          charIndex = index;
          return true;
        }
      });
      if (deletedChar === ' ' && !!charIndex) {
        raw = raw.slice(0, charIndex - 1) + raw.slice(charIndex);
      }
    }
  }


  const { skipFormattingReal, skipFormattingDecimals, trimSeparator } = formatting || {};
  const { decimalSeparator } = getNumberFormatSettings();

  if (raw.endsWith(',') || raw.endsWith('.')) {
    raw = raw.slice(0, -1) + decimalSeparator;
  }

  raw = raw.replaceAll(' ', '');

  // remove non-numeric charsets except comma and dot
  raw = raw.replace(/[^0-9\,\.]/g, '');
  // replace all comma with dot
  raw = raw.replace(/\,/g, '.');
  // allow only one leading zero
  raw = raw.replace(/^([0]+)/, '0');
  // prepend zero before leading comma
  raw = raw.replace(/^([\.]+)/, '0.');

  // allow only one comma
  let commaFound = false;
  raw = raw.replace(/\./g, () => {
    if (!commaFound) {
      commaFound = true;
      return '.';
    } else {
      return '';
    }
  });

  // apply length limitations
  const exp = raw.split('.');
  if (!skipFormattingReal) {
    exp[0] = exp[0].substring(0, 16);
  }
  let expNumLength = exp[0].length;
  exp[0] = exp[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  if (exp[1]) {
    exp[1] = exp[1]
      .substring(0, Math.min(decimals, skipFormattingDecimals ? 255 : Math.max(16 - expNumLength, 0)))
      .trim();
  }

  return trimSeparator && typeof exp[1] === 'string' && exp[1].length === 0
    ? exp[0]
    : exp.join(decimalSeparator);
}

export function formatCurrency(amount: string, currency: string, neg?: boolean): string {
  const symbols = CurrencySymbols[currency];
  if (!symbols) {
    return `${neg ? '-' : ''}${formatNum(amount)} ${currency?.toUpperCase()}`;
  }

  if (!symbols.end) {
    return `${neg ? '-' : ''}${symbols.symbol} ${formatNum(amount)}`;
  }
  return `${neg ? '-' : ''}${formatNum(amount)} ${symbols.symbol}`;
}
