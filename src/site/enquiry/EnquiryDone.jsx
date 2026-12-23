import { useSite } from '../../context/SiteProvider';
import { telLink, whatsappLink } from '../../lib/whatsapp';
import Icon from '../components/Icon/Icon';
import LineIcon from '../art/LineIcon';

export default function EnquiryDone({ values, reference, onAgain }) {
  const { content, t, lang } = useSite();
  const { enquiry, contact, ui } = content;
  const occasion = content.ceremonies.items.find(item => item.slug === values.occasion);
  const name = occasion ? occasion.name[lang === 'en' ? 1 : 0] : '';
  const text =
    lang === 'en'
      ? `Namaste, I sent an enquiry${reference ? ` (${reference})` : ''} for ${name} on ${values.date} in ${values.city}. My name is ${values.name}.`
      : `नमस्ते, मैंने ${name} के लिए ${values.date} को ${values.city} में आरती की पूछताछ भेजी है${reference ? ` (${reference})` : ''}। मेरा नाम ${values.name} है।`;

  return (
    <div className="done">
      <LineIcon name="deepak" size={64} />
      {reference && (
        <p className="done__ref">
          <span>{t(enquiry.reference)}</span>
          <b>{reference}</b>
        </p>
      )}
      <h3 className="display-3">{t(enquiry.done)}</h3>
      <p className="lead">{t(enquiry.doneSub)}</p>
      <div className="done__actions">
        <a className="btn btn--primary" href={whatsappLink(contact, text)} target="_blank" rel="noreferrer">
          <Icon name="whatsapp" />
          {t(ui.whatsapp)}
        </a>
        <a className="btn btn--ghost" href={telLink(contact.phone)}>
          <Icon name="phone" />
          {t(ui.call)}
        </a>
      </div>
      <button type="button" className="text-link" onClick={onAgain}>
        {t(enquiry.again)}
      </button>
    </div>
  );
}
