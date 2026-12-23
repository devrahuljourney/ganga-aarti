export default function PlainField({ label, value, onChange }) {
  return (
    <label className="a-field">
      <span>{label}</span>
      <input value={value || ''} onChange={event => onChange(event.target.value)} />
    </label>
  );
}
