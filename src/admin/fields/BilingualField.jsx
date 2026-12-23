export default function BilingualField({ label, value, onChange, multiline }) {
  const pair = Array.isArray(value) ? value : [value || '', ''];
  const Input = multiline ? 'textarea' : 'input';
  const set = (index, text) => onChange(index ? [pair[0], text] : [text, pair[1]]);
  return (
    <div className="a-field a-field--pair">
      <span>{label}</span>
      <div className="a-pair">
        <label>
          <small>हिन्दी</small>
          <Input lang="hi" value={pair[0]} rows={multiline ? 3 : undefined} onChange={event => set(0, event.target.value)} />
        </label>
        <label>
          <small>English</small>
          <Input lang="en" value={pair[1]} rows={multiline ? 3 : undefined} onChange={event => set(1, event.target.value)} />
        </label>
      </div>
    </div>
  );
}
