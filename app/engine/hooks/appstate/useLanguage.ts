import { useRecoilState } from "recoil";
import { languageState, storeLanguage } from "../../state/language";
import type { SupportedLanguages } from "../../../i18n/resources";

export function useLanguage() {
    const [language, setLanguage] = useRecoilState(languageState);
    function selectLanguage(next: SupportedLanguages) {
        // Recoil skips onSet when the user explicitly picks the detected language.
        if (next === language) {
            storeLanguage(next);
        } else {
            setLanguage(next);
        }
    }
    return [language, selectLanguage] as const;
}
