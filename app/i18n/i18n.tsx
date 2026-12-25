import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLanguageState } from '../engine/state/language';
import { langResources } from './resources';

export { langResources, lagnTitles } from './resources';
export type { SupportedLanguages } from './resources';

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources: langResources,
    lng: getLanguageState(),
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });