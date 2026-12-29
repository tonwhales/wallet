import en from './i18n_en';
import ru from './i18n_ru';
import es from './i18n_es';
import de from './i18n_de';
import fr from './i18n_fr';
import it from './i18n_it';
import pt from './i18n_pt';
import uk from './i18n_uk';
import { draftResources } from './drafts';

export const langResources = {
  en: { translation: en },
  ru: { translation: ru },
  'es-ES': { translation: { ...es, lang: 'es-ES' } },
  de: { translation: de },
  fr: { translation: fr },
  it: { translation: it },
  'pt-PT': { translation: { ...pt, lang: 'pt-PT' } },
  uk: { translation: uk },
  ...draftResources,
};

export type SupportedLanguages = keyof typeof langResources;

export const lagnTitles: Record<string, string> = {
  en: 'English',
  ru: 'Русский',
  uk: 'Українська',
  de: 'Deutsch',
  fr: 'Français',
  'es-ES': 'Español (España)',
  'es-419': 'Español (Latinoamérica)',
  it: 'Italiano',
  'pt-BR': 'Português (Brasil)',
  'pt-PT': 'Português (Portugal)',
  tr: 'Türkçe',
  'zh-Hans': '简体中文',
  id: 'Bahasa Indonesia',
  ar: 'العربية',
  ja: '日本語',
  ko: '한국어',
  th: 'ไทย',
  vi: 'Tiếng Việt',
  'zh-Hant': '繁體中文',
  fa: 'فارسی',
  hi: 'हिन्दी',
  he: 'עברית',
  pl: 'Polski',
  'uz-Latn': 'Oʻzbekcha (lotin)',
  fil: 'Filipino',
  hy: 'Հայերեն',
  kk: 'Қазақша',
  bn: 'বাংলা',
  ur: 'اردو',
  'az-Latn': 'Azərbaycan dili (latın)',
  ky: 'Кыргызча',
  ka: 'ქართული',
} satisfies Record<SupportedLanguages, string>;
