import { useSite } from '../../../context/SiteProvider';
import { burstPetals } from '../../../lib/petals';
import Magnetic from '../../components/Magnetic/Magnetic';
import Icon from '../../components/Icon/Icon';
import Field from './Field';
import { useEnquiryForm } from './useEnquiryForm';

export default function EnquiryForm({ onSent }) {
  const { t, content, lang, occasion, chime } = useSite();
  const { fields, teams } = content.enquiry;
  const { bind, submit, status, minDate } = useEnquiryForm({
    occasion,
    lang,
    onSuccess: () => {
      burstPetals();
      chime(523);
      onSent();
    }
  });

  return (
    <form className="enquiry-form" onSubmit={submit}>
      <Field label={t(fields.occasion)}>
        <select {...bind('occasion')}>
          {content.occasions.items.map(item => (
            <option key={item.id} value={item.id}>
              {t(item.name)}
            </option>
          ))}
        </select>
      </Field>
      <Field label={t(fields.team)}>
        <select {...bind('team')}>
          <option value="">{t(fields.teamUnsure)}</option>
          {teams.map(size => (
            <option key={size} value={size}>
              {size} {t(fields.pandits)}
            </option>
          ))}
        </select>
      </Field>
      <Field label={t(fields.date)}>
        <input type="date" min={minDate} required {...bind('date')} />
      </Field>
      <Field label={t(fields.city)}>
        <input autoComplete="address-level2" required {...bind('city')} />
      </Field>
      <Field label={t(fields.name)}>
        <input autoComplete="name" required {...bind('name')} />
      </Field>
      <Field label={t(fields.phone)}>
        <input type="tel" inputMode="tel" autoComplete="tel" pattern="[+0-9 \-]{10,16}" required {...bind('phone')} />
      </Field>
      <Field label={t(fields.message)} hint={t(fields.optional)} wide>
        <textarea rows="2" {...bind('message')} />
      </Field>
      <input className="visually-hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" {...bind('website')} />
      {status === 'error' && (
        <p className="enquiry-form__error" role="alert">
          {t(content.enquiry.fail)}
        </p>
      )}
      <div className="enquiry-form__submit">
        <Magnetic strength={0.2}>
          <button className="btn btn--fire" disabled={status === 'sending'}>
            {status === 'sending' ? t(content.enquiry.sending) : t(content.enquiry.send)}
            <Icon name="arrow" />
          </button>
        </Magnetic>
      </div>
    </form>
  );
}
