export default function Segmented({ label, options, value, onChange }) {
  return (
    <fieldset className="seg">
      <legend className="field__label">{label}</legend>
      <div className="seg__row">
        {options.map(option => (
          <button type="button" key={option.value} className={`seg__opt ${value === option.value ? 'is-on' : ''}`} aria-pressed={value === option.value} onClick={() => onChange(value === option.value ? '' : option.value)}>
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
