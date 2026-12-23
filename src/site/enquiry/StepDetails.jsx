import { useSite } from '../../context/SiteProvider';
import Field from './Field';
import Segmented from './Segmented';

export default function StepDetails({ form }) {
  const { content, t } = useSite();
  const { fields, teams } = content.enquiry;
  const teamOptions = [...teams.map(size => ({ value: String(size), label: `${size} ${t(fields.pandits)}` })), { value: 'unsure', label: t(fields.teamUnsure) }];
  const venueOptions = fields.venues.map(pair => ({ value: pair[1], label: t(pair) }));

  return (
    <div className="wiz__step wiz__grid">
      <Field label={t(fields.date)} error={form.errors.date}>
        <input type="date" min={form.today} value={form.values.date} onChange={event => form.set('date', event.target.value)} />
      </Field>
      <Field label={t(fields.city)} error={form.errors.city}>
        <input type="text" autoComplete="address-level2" value={form.values.city} onChange={event => form.set('city', event.target.value)} />
      </Field>
      <div className="field--wide">
        <Segmented label={t(fields.team)} options={teamOptions} value={form.values.team} onChange={value => form.set('team', value)} />
      </div>
      <div className="field--wide">
        <Segmented label={t(fields.venue)} options={venueOptions} value={form.values.venue} onChange={value => form.set('venue', value)} />
      </div>
    </div>
  );
}
