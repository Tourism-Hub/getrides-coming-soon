import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import enLanding from '../../locales/en/landing.json';
import ruLanding from '../../locales/ru/landing.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { landing: enLanding },
      ru: { landing: ruLanding },
    },
    fallbackLng: 'en',
    defaultNS: 'landing',
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'gr_lang',
    },
  });

export default i18n;
