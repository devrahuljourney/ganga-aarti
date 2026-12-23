import { useSite } from '../../../context/SiteProvider';
import Icon from '../../components/Icon/Icon';

export default function ContactLinks() {
  const { t, content } = useSite();
  const { phone, whatsapp } = content.contact;
  const wa = (whatsapp || phone).replace(/\D/g, '');
  return (
    <div className="contact-links">
      <a href={`tel:${phone.replace(/\s/g, '')}`}>
        <Icon name="phone" />
        <span>
          <small>{t(content.ui.call)}</small>
          {phone}
        </span>
      </a>
      <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer">
        <Icon name="whatsapp" />
        <span>
          <small>{t(content.ui.whatsapp)}</small>
          {whatsapp || phone}
        </span>
      </a>
    </div>
  );
}
