import { createContext, useContext, useState } from 'react';
import en from '../locales/en.json';
import es from '../locales/es.json';

const LOCALES = { en, es };

const I18nContext = createContext({ lang: 'en', setLang: () => {}, t: (k) => k, locale: en });

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const stored = localStorage.getItem('appLanguage');
    return LOCALES[stored] ? stored : 'en';
  });

  const setLang = (l) => {
    if (LOCALES[l]) {
      localStorage.setItem('appLanguage', l);
      setLangState(l);
    }
  };

  const locale = LOCALES[lang] || en;

  const t = (key) => {
    const val = key.split('.').reduce((obj, k) => obj?.[k], locale);
    if (val === undefined || val === null) return key;
    return val;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t, locale }}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = () => useContext(I18nContext);