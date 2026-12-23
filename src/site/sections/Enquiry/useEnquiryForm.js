import { useEffect, useState } from 'react';
import { api } from '../../../lib/api';

const today = () => new Date().toISOString().slice(0, 10);

export function useEnquiryForm({ occasion, lang, onSuccess }) {
  const [values, setValues] = useState({ occasion, team: '', date: '', city: '', name: '', phone: '', message: '', website: '' });
  const [status, setStatus] = useState('idle');

  useEffect(() => setValues(current => ({ ...current, occasion })), [occasion]);

  const bind = name => ({
    name,
    value: values[name],
    onChange: event => setValues(current => ({ ...current, [name]: event.target.value }))
  });

  const submit = async event => {
    event.preventDefault();
    setStatus('sending');
    try {
      await api.sendEnquiry({ ...values, lang });
      setStatus('idle');
      onSuccess();
    } catch {
      setStatus('error');
    }
  };

  return { bind, submit, status, minDate: today() };
}
