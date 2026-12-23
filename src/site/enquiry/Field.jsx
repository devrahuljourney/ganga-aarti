export default function Field({ label, hint, error, children, wide }) {
  return (
    <label className={`field ${error ? 'has-error' : ''} ${wide ? 'field--wide' : ''}`}>
      <span className="field__label">
        {label}
        {hint && <em>{hint}</em>}
      </span>
      {children}
    </label>
  );
}
