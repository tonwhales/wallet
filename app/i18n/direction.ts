import { createContext, useContext } from 'react';

export const DirectionContext = createContext<'ltr' | 'rtl'>('ltr');

export function languageDirection(language: string) {
    return ['ar', 'fa', 'he', 'ur'].includes(language) ? 'rtl' : 'ltr';
}

// Nested Text shares the surrounding paragraph. Isolate only the displayed run,
// including its sign and unit, never the underlying input or clipboard value.
export function useLtrSpan() {
    return useContext(DirectionContext) === 'rtl' ? rtlSpan : plainSpan;
}

const rtlSpan = { start: '\u2066', end: '\u2069' };
const plainSpan = { start: '', end: '' };
