import { atom } from 'recoil';
import { storagePersistence } from '../../storage/storage';
import i18n from 'i18next';
import { getLocales } from 'react-native-localize';
import { preferredLanguage, savedLanguage } from '../../i18n/locale';
import type { SupportedLanguages } from '../../i18n/resources';

export const langKey = 'languageState';

export function getLanguageState() {
    const stored = storagePersistence.getString(langKey);
    const language = savedLanguage(stored);
    if (language && language !== stored) {
        storeLanguage(language);
    }
    return language ?? preferredLanguage(getLocales());
}

export function storeLanguage(language: SupportedLanguages) {
    storagePersistence.set(langKey, language);
}

export const languageState = atom({
    key: 'language',
    default: getLanguageState(),
    effects: [({ onSet, setSelf }) => {
        setSelf(getLanguageState());
        onSet((language) => {
            storeLanguage(language);
            i18n.changeLanguage(language);
        });
    }]
});
