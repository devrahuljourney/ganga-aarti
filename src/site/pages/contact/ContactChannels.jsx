import { useSite } from '../../../context/SiteProvider';
import { telLink, whatsappLink } from '../../../lib/whatsapp';
import Reveal from '../../components/Reveal/Reveal';
import Icon from '../../components/Icon/Icon';
import LineIcon from '../../art/LineIcon';

function Channel({ icon, label, value, note, href, external }) {
  const Tag = href ? 'a' : 'div';
  return (
    <Tag className="channel" href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      <span className="channel__icon">
        <Icon name={icon} size={18} />
      </span>
      <span className="channel__body">
        <em>{label}</em>
        <b>{value}</b>
        {note && <small>{note}</small>}
      </span>
      {href && <Icon name="arrow" className="channel__go" />}
    </Tag>
  );
}

export default function ContactChannels() {
  const { content, t } = useSite();
  const { contact, enquiry } = content;
  const ch = enquiry.channels;

  return (
    <Reveal className="channels" stagger={0.08}>
      <div className="channels__promise">
        <LineIcon name="phone" size={44} />
        <p className="display-4">{t(contact.promise)}</p>
      </div>
      <Channel icon="phone" label={t(ch.call)} value={contact.phone} href={telLink(contact.phone)} />
      <Channel icon="whatsapp" label={t(ch.whatsapp)} value={contact.whatsapp || contact.phone} note={t(ch.whatsappNote)} href={whatsappLink(contact)} external />
      <Channel icon="mail" label={t(ch.email)} value={contact.email} href={`mailto:${contact.email}`} />
      <Channel icon="clock" label={t(ch.hours)} value={t(contact.hours)} />
      <Channel icon="pin" label={t(ch.visit)} value={t(contact.city)} note={t(['देश के किसी भी शहर में आयोजन', 'Events in any city across India'])} />
    </Reveal>
  );
}
