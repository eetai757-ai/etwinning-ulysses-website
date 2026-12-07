import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import en from '@/locales/en/translation.json'
import it from '@/locales/it/translation.json'
import tr from '@/locales/tr/translation.json'
import es from '@/locales/es/translation.json'

export const STORAGE_KEY = 'etwinning-language'

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      it: { translation: it },
      tr: { translation: tr },
      es: { translation: es },
    },
    supportedLngs: ['en', 'it', 'tr', 'es'],
    fallbackLng: 'en', // anything not yet translated falls back to English
    lng: undefined,
    nonExplicitSupportedLngs: true,
    interpolation: { escapeValue: false },
    detection: {
      // Only a saved choice is honoured; first-time visitors always start in English.
      order: ['localStorage'],
      lookupLocalStorage: STORAGE_KEY,
      caches: ['localStorage'],
    },
  })

const syncHtmlLang = (lng: string) => { document.documentElement.lang = lng.split('-')[0] }
syncHtmlLang(i18n.resolvedLanguage ?? 'en')
i18n.on('languageChanged', syncHtmlLang)

export default i18n
