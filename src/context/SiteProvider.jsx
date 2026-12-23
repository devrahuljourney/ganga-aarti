import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { defaults, deepMerge } from '../data/defaults';
import { api } from '../lib/api';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [content, setContent] = useState(defaults);
  const [lang, setLang] = useState(() => localStorage.getItem('kj-lang') || 'hi');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    api.content().then(data => setContent(deepMerge(defaults, data))).catch(() => {});
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('kj-lang', lang);
  }, [lang]);

  const t = useCallback(pair => (Array.isArray(pair) ? pair[lang === 'en' ? 1 : 0] || pair[0] : pair ?? ''), [lang]);
  const toggleLang = useCallback(() => setLang(current => (current === 'hi' ? 'en' : 'hi')), []);

  const value = useMemo(() => ({ content, lang, t, toggleLang, ready, setReady }), [content, lang, t, toggleLang, ready]);

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);
