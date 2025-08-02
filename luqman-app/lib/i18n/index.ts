import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as RNLocalize from 'react-native-localize';

import en from './en.json';
import ar from './ar.json';

const resources = {
  en: { translation: en },
  ar: { translation: ar },
};

// fallback language if device language isn't supported
const fallback = { languageTag: 'ar', isRTL: true };

const { languageTag } =
  RNLocalize.findBestLanguageTag(Object.keys(resources)) || fallback;

i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    resources,
    lng: languageTag,
    fallbackLng: fallback.languageTag,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
