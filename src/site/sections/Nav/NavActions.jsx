import { useSite } from '../../../context/SiteProvider';
import Icon from '../../components/Icon/Icon';

export default function NavActions() {
  const { t, content, lang, toggleLang, sound, toggleSound } = useSite();
  return (
    <div className="nav-actions">
      <button className={`nav-actions__sound ${sound ? 'is-on' : ''}`} onClick={toggleSound} aria-pressed={sound} title={t(content.ui.sound)}>
        <Icon name="bell" size={18} />
        <span className="nav-actions__bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="visually-hidden">{t(content.ui.sound)}</span>
      </button>
      <button className="nav-actions__lang" onClick={toggleLang} aria-label={lang === 'hi' ? 'Switch to English' : 'हिन्दी में देखें'}>
        <span className={lang === 'hi' ? 'is-on' : ''}>हि</span>
        <span className={lang === 'en' ? 'is-on' : ''}>EN</span>
      </button>
    </div>
  );
}
