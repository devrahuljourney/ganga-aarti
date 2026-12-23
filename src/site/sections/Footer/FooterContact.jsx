import { useSite } from '../../../context/SiteProvider';
import { scroller } from '../../../lib/scroller';
import Icon from '../../components/Icon/Icon';

export default function FooterContact() {
  const { t, content } = useSite();
  const { phone, email, instagram, youtube, city } = content.contact;
  const socials = [
    ['instagram', instagram],
    ['youtube', youtube]
  ].filter(([, url]) => url);

  return (
    <div className="footer__grid">
      <div>
        <p className="footer__brand deva gold-text">{t(content.brandFull)}</p>
        <p className="footer__muted">
          <Icon name="pin" size={16} /> {t(city)}
        </p>
      </div>
      <div className="footer__col">
        <a href={`tel:${phone.replace(/\s/g, '')}`}>
          <Icon name="phone" size={16} /> {phone}
        </a>
        {email && (
          <a href={`mailto:${email}`}>
            <Icon name="mail" size={16} /> {email}
          </a>
        )}
        {socials.map(([name, url]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer">
            <Icon name={name} size={16} /> {name}
          </a>
        ))}
      </div>
      <nav className="footer__col" aria-label="Footer">
        {content.ui.nav.map(item => (
          <a
            key={item.href}
            href={item.href}
            onClick={event => {
              event.preventDefault();
              scroller.to(item.href);
            }}
          >
            {t(item.label)}
          </a>
        ))}
      </nav>
    </div>
  );
}
