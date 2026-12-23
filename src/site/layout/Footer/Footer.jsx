import { useSite } from '../../../context/SiteProvider';
import { telLink, whatsappLink } from '../../../lib/whatsapp';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';
import Skyline from '../../art/Skyline';
import Reveal from '../../components/Reveal/Reveal';
import Wordmark from '../Nav/Wordmark';
import FooterColumn from './FooterColumn';
import './Footer.css';

export default function Footer() {
  const { content, t } = useSite();
  const { contact, footer } = content;
  const year = new Date().getFullYear();

  return (
    <footer className="footer theme-dark-2">
      <Skyline className="footer__skyline" scrub />
      <div className="footer__inner container">
        <Reveal className="footer__top">
          <p className="footer__blessing deva">{t(footer.blessing)}</p>
          <TransitionLink to="/" className="footer__brand">
            <Wordmark />
          </TransitionLink>
          <p className="footer__line">{t(footer.line)}</p>
        </Reveal>

        <Reveal className="footer__cols" stagger={0.08}>
          <FooterColumn title={t(footer.pages)}>
            <TransitionLink to="/">{t(content.ui.home)}</TransitionLink>
            {content.ui.nav.map(item => (
              <TransitionLink key={item.to} to={item.to}>
                {t(item.label)}
              </TransitionLink>
            ))}
          </FooterColumn>
          <FooterColumn title={t(content.ceremonies.label)}>
            {content.ceremonies.items.map(item => (
              <TransitionLink key={item.slug} to={`/ceremonies/${item.slug}`}>
                {t(item.name)}
              </TransitionLink>
            ))}
          </FooterColumn>
          <FooterColumn title={t(footer.reach)}>
            <a href={telLink(contact.phone)}>{contact.phone}</a>
            <a href={whatsappLink(contact)} target="_blank" rel="noreferrer">
              {t(content.ui.whatsapp)}
            </a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <span>{t(contact.city)}</span>
            <span className="footer__social">
              {contact.instagram && (
                <a href={contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                  <Icon name="instagram" />
                </a>
              )}
              {contact.youtube && (
                <a href={contact.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
                  <Icon name="youtube" />
                </a>
              )}
            </span>
          </FooterColumn>
          <FooterColumn title={t(footer.policies)}>
            {content.policies.map(item => (
              <TransitionLink key={item.slug} to={`/policies/${item.slug}`}>
                {t(item.title)}
              </TransitionLink>
            ))}
          </FooterColumn>
        </Reveal>

        <div className="footer__base">
          <span>
            © {year} {t(content.brandFull)}
          </span>
          <span>{t(content.tagline)}</span>
        </div>
      </div>
    </footer>
  );
}
