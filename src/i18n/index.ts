import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import en from '../locales/en/translation.json'
import es from '../locales/es/translation.json'
import it from '../locales/it/translation.json'
import tr from '../locales/tr/translation.json'

export const supportedLanguages = ['en', 'it', 'tr', 'es'] as const
export const STORAGE_KEY = 'etwinning-lang'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      it: { translation: it },
      tr: { translation: tr },
      es: { translation: es },
    },
    supportedLngs: supportedLanguages,
    nonExplicitSupportedLngs: true,
    // English is the default and the fallback for any missing key
    fallbackLng: 'en',
    detection: {
      // Only a choice the visitor made counts; otherwise English is used
      order: ['localStorage'],
      lookupLocalStorage: STORAGE_KEY,
      caches: ['localStorage'],
    },
    interpolation: { escapeValue: false },
    returnNull: false,
  })

const syncHtmlLang = (lng: string) => {
  document.documentElement.lang = lng
}
syncHtmlLang(i18n.resolvedLanguage ?? 'en')
i18n.on('languageChanged', syncHtmlLang)

export default i18n
