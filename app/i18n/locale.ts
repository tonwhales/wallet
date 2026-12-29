import type { Locale } from 'react-native-localize';
import { langResources, SupportedLanguages } from './resources';

export const availableLanguages = Object.keys(langResources) as SupportedLanguages[];

export function savedLanguage(code?: string) {
    const canonical = code === 'es' ? 'es-ES' : code === 'pt' ? 'pt-PT' : code;
    return availableLanguages.find(language => language === canonical);
}

// react-native-localize reports the numeric region 419 as UN.
const latinAmerica = new Set('419 UN AR BO BR BZ CL CO CR CU DO EC GT HN MX NI PA PE PR PY SV US UY VE'.split(' '));

function deviceLanguage(locale: Locale) {
    const [tagLanguage, second, third] = (locale.languageTag || '').split(/[-_]/);
    const language = (tagLanguage || locale.languageCode).toLowerCase();
    const hasScript = second?.length === 4;
    const script = (hasScript ? second : locale.scriptCode)?.toLowerCase();
    const region = ((hasScript ? third : second) || locale.countryCode)?.toUpperCase();

    switch (language) {
        case 'es': return savedLanguage(latinAmerica.has(region) ? 'es-419' : 'es-ES') ?? savedLanguage('es');
        case 'pt': return savedLanguage(region === 'BR' ? 'pt-BR' : 'pt-PT') ?? savedLanguage('pt');
        case 'zh': {
            const traditional = script ? script === 'hant' : ['TW', 'HK', 'MO'].includes(region);
            return savedLanguage(traditional ? 'zh-Hant' : 'zh-Hans');
        }
        case 'az':
        case 'uz': return savedLanguage(`${language}-Latn`);
        case 'tl': return savedLanguage('fil');
        case 'iw': return savedLanguage('he');
        case 'in': return savedLanguage('id');
        default: return savedLanguage(language);
    }
}

export function preferredLanguage(locales: readonly Locale[]): SupportedLanguages {
    for (const locale of locales) {
        const language = deviceLanguage(locale);
        if (language) {
            return language;
        }
    }
    return 'en';
}
