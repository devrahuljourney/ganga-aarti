import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../../lib/api';
import { useSite } from '../../context/SiteProvider';

const today = () => new Date().toISOString().slice(0, 10);

export function useEnquiry() {
  const { content, lang } = useSite();
  const [params] = useSearchParams();
  const slugs = content.ceremonies.items.map(item => item.slug);
  const presetOccasion = slugs.includes(params.get('occasion')) ? params.get('occasion') : '';
  const presetTeam = content.enquiry.teams.map(String).includes(params.get('team')) ? params.get('team') : '';

  const [values, setValues] = useState({ occasion: presetOccasion, team: presetTeam, date: '', city: '', venue: '', name: '', phone: '', message: '', website: '' });
  const [step, setStep] = useState(presetOccasion ? 1 : 0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [reference, setReference] = useState('');

  const set = (key, value) => {
    setValues(current => ({ ...current, [key]: value }));
    setErrors(current => ({ ...current, [key]: false }));
  };

  const check = index => {
    const next = {};
    if (index === 0 && !values.occasion) next.occasion = true;
    if (index === 1) {
      if (!values.date || values.date < today()) next.date = true;
      if (!values.city.trim()) next.city = true;
    }
    if (index === 2) {
      if (!values.name.trim()) next.name = true;
      if (values.phone.replace(/\D/g, '').length < 10) next.phone = true;
    }
    setErrors(next);
    return !Object.keys(next).length;
  };

  const next = () => check(step) && setStep(s => Math.min(2, s + 1));
  const back = () => setStep(s => Math.max(0, s - 1));
  const goTo = index => index < step && setStep(index);

  const submit = async () => {
    if (!check(2)) return;
    setStatus('sending');
    try {
      const result = await api.sendEnquiry({ ...values, lang });
      setReference(result?.ref || '');
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  const reset = () => {
    setValues(current => ({ ...current, occasion: '', team: '', date: '', city: '', venue: '', message: '' }));
    setStep(0);
    setStatus('idle');
    setReference('');
  };

  return { values, set, step, next, back, goTo, errors, status, reference, submit, reset, today: today() };
}
