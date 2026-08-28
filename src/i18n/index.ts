import { translations, Language, Translations } from './translations';

export { translations };
export type { Language, Translations };

export function getTranslations(lang: Language): Translations {
  return translations[lang] || translations.en;
}
