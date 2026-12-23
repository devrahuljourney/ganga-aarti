export default function Field({ label, hint, children, wide = false }) {
  return (
    <label className={`field ${wide ? 'field--wide' : ''}`}>
      <span className="field__label">
        {label}
        {hint && <small>{hint}</small>}
      </span>
      {children}
      <span className="field__line" aria-hidden="true" />
    </label>
  );
}
