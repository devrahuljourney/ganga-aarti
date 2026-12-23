import { useSite } from '../../../context/SiteProvider';

export default function LangToggle({ className = '' }) {
  const { lang, toggleLang } = useSite();
  return (
    <button className={`lang ${className}`} onClick={toggleLang} aria-label={lang === 'hi' ? 'Switch to English' : 'हिन्दी में देखें'}>
      <span className={lang === 'hi' ? 'is-on' : ''}>हि</span>
      <span className="lang__sep" />
      <span className={lang === 'en' ? 'is-on' : ''}>EN</span>
    </button>
  );
}
