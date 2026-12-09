import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import HttpBackend from 'i18next-http-backend'

export const LANGS = ['ar', 'fr', 'en']
export const RTL = new Set(['ar', 'he', 'fa', 'ur'])
export const dirOf = (lng) => (RTL.has(lng) ? 'rtl' : 'ltr')

// The admin UI follows the global language (switcher, saved in localStorage).
// Public landing pages use the visitor's language through getFixedT, without touching it.
i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    supportedLngs: LANGS,
    fallbackLng: 'ar',
    preload: LANGS,
    load: 'languageOnly',
    backend: { loadPath: '/locales/{{lng}}/translation.json' },
    detection: { order: ['localStorage', 'navigator'], lookupLocalStorage: 'admin_lang', caches: ['localStorage'] },
    interpolation: { escapeValue: false },
  })

export default i18n
