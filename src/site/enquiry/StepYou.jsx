import { useSite } from '../../context/SiteProvider';
import Field from './Field';

export default function StepYou({ form }) {
  const { content, t } = useSite();
  const { fields } = content.enquiry;

  return (
    <div className="wiz__step wiz__grid">
      <Field label={t(fields.name)} error={form.errors.name}>
        <input type="text" autoComplete="name" value={form.values.name} onChange={event => form.set('name', event.target.value)} />
      </Field>
      <Field label={t(fields.phone)} error={form.errors.phone}>
        <input type="tel" inputMode="tel" autoComplete="tel" value={form.values.phone} onChange={event => form.set('phone', event.target.value)} />
      </Field>
      <Field label={t(fields.message)} hint={t(fields.optional)} wide>
        <textarea rows="3" value={form.values.message} onChange={event => form.set('message', event.target.value)} />
      </Field>
      <input className="visually-hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.values.website} onChange={event => form.set('website', event.target.value)} name="website" />
    </div>
  );
}
