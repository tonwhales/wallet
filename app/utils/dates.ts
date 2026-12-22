import { endOfDay, format, isThisYear, isToday, isYesterday, Locale } from "date-fns";
import { de, enUS, es, fr, it, pt, ru, uk } from 'date-fns/locale';
import * as RNLocalize from 'react-native-localize';
import type { SupportedLanguages } from '../i18n/i18n';
import { t } from "../i18n/t";

const locales: Record<SupportedLanguages, Locale> = { en: enUS, de, es, fr, it, pt, ru, uk };

function dateLocale() {
    return locales[t('lang') as SupportedLanguages] ?? enUS;
}

export function formatDate(src: number, dateFormat?: string) {
    if (isToday(src * 1000)) {
        return t('common.today');
    }
    if (isYesterday(src * 1000)) {
        return t('common.yesterday');
    }
    const pattern = isThisYear(src * 1000) ? dateFormat || 'd MMMM' : 'PPP';
    return format(src * 1000, pattern, { locale: dateLocale() });
}

export function formatTime(src: number) {
    return format(src * 1000, RNLocalize.uses24HourClock() ? 'HH:mm' : 'hh:mm aa', { locale: dateLocale() });
}

export function getDateKey(src: number) {
    return endOfDay(src * 1000).toString();
}