import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { defaults, deepMerge } from '../data/defaults';
import { api } from '../lib/api';
import { ringBell } from '../lib/bell';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [content, setContent] = useState(defaults);
  const [lang, setLang] = useState(() => localStorage.getItem('kj-lang') || 'hi');
  const [sound, setSound] = useState(false);
  const [ready, setReady] = useState(false);
  const [occasion, setOccasion] = useState(defaults.occasions.items[0].id);

  useEffect(() => {
    api.content().then(data => setContent(deepMerge(defaults, data))).catch(() => {});
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('kj-lang', lang);
  }, [lang]);

  const t = useCallback(pair => (Array.isArray(pair) ? pair[lang === 'en' ? 1 : 0] || pair[0] : pair ?? ''), [lang]);
  const toggleLang = useCallback(() => setLang(current => (current === 'hi' ? 'en' : 'hi')), []);
  const chime = useCallback(pitch => sound && ringBell(pitch), [sound]);
  const toggleSound = useCallback(() => {
    setSound(current => {
      if (!current) ringBell();
      return !current;
    });
  }, []);

  const value = useMemo(
    () => ({ content, lang, t, toggleLang, sound, toggleSound, chime, ready, setReady, occasion, setOccasion }),
    [content, lang, t, toggleLang, sound, toggleSound, chime, ready, occasion]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);
