import { endOfDay, format, isThisYear, isToday, isYesterday, Locale } from 'date-fns';
import {
    ar, az, bn, de, enUS, es, faIR, fr, he, hi, hy, id, it, ja, ka, kk, ko,
    pl, pt, ptBR, ru, th, tr, uk, uz, vi, zhCN, zhTW,
} from 'date-fns/locale';
import * as RNLocalize from 'react-native-localize';
import type { SupportedLanguages } from '../i18n/resources';
import { t } from '../i18n/t';

// date-fns 2 has no Filipino, Urdu or Kyrgyz locale.
const locales: Record<SupportedLanguages, Locale | null> = {
    en: enUS, de, 'es-ES': es, 'es-419': es, fr, it, 'pt-PT': pt, 'pt-BR': ptBR, ru, uk,
    tr, 'zh-Hans': zhCN, 'zh-Hant': zhTW, id, ar, ja, ko, th, vi, fa: faIR, hi, he, pl,
    'uz-Latn': uz, hy, kk, bn, 'az-Latn': az, ka, fil: null, ur: null, ky: null,
};

export function formatDate(src: number, dateFormat?: string) {
    const date = new Date(src * 1000);
    if (isToday(date)) {
        return t('common.today');
    }
    if (isYesterday(date)) {
        return t('common.yesterday');
    }
    const language = t('lang') as SupportedLanguages;
    const locale = locales[language];
    const pattern = isThisYear(date) ? dateFormat || 'd MMMM' : 'PPP';
    if (!locale) {
        if (pattern === 'PPP' || pattern === 'd MMMM') {
            return new Intl.DateTimeFormat(language, {
                day: 'numeric', month: 'long', year: pattern === 'PPP' ? 'numeric' : undefined,
            }).format(date);
        }
        if (pattern === 'MMMM dd, yyyy') {
            const month = new Intl.DateTimeFormat(language, { month: 'long' }).format(date);
            return `${month} ${format(date, 'dd, yyyy')}`;
        }
    }
    return format(date, pattern, { locale: locale ?? enUS });
}

export function formatTime(src: number) {
    const language = t('lang') as SupportedLanguages;
    const locale = locales[language];
    const clock24 = RNLocalize.uses24HourClock();
    if (!clock24 && !locale) {
        return new Intl.DateTimeFormat(language, { hour: '2-digit', minute: '2-digit', hour12: true }).format(src * 1000);
    }
    return format(src * 1000, clock24 ? 'HH:mm' : 'hh:mm aa', { locale: locale ?? enUS });
}

export function getDateKey(src: number) {
    return endOfDay(src * 1000).toString();
}