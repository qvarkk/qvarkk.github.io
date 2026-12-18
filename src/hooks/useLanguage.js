import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_LANGUAGE, LANGUAGES, translations } from '../i18n/index.js';

const STORAGE_KEY = 'portfolio-lang';

function readInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(saved)) return saved;
    return navigator.language?.toLowerCase().startsWith('ru') ? 'ru' : 'en';
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function useLanguage() {
  const [lang, setLangState] = useState(readInitialLanguage);
  const messages = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // localStorage может быть недоступен — язык всё равно применится.
    }
  }, [lang]);

  useEffect(() => {
    document.title = messages.meta.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', messages.meta.description);
  }, [messages]);

  const setLang = useCallback((next) => {
    if (LANGUAGES.includes(next)) setLangState(next);
  }, []);

  return { lang, setLang, t: messages };
}
