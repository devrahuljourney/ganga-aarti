import { useEffect, useState } from 'react';

export default function NumbersField({ label, value = [], onChange }) {
  const [text, setText] = useState(value.join(', '));
  useEffect(() => setText(value.join(', ')), [value.join(',')]);
  const commit = () => onChange(text.split(/[,\s]+/).map(Number).filter(n => Number.isFinite(n) && n > 0));
  return (
    <label className="a-field">
      <span>{label}</span>
      <input value={text} onChange={event => setText(event.target.value)} onBlur={commit} placeholder="3, 5, 7, 11" />
    </label>
  );
}
