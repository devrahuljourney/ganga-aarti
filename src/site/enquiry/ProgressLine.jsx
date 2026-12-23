export default function ProgressLine({ steps, step, onSelect }) {
  return (
    <ol className="wiz__progress">
      {steps.map((label, i) => (
        <li key={i} className={`${i === step ? 'is-active' : ''} ${i < step ? 'is-done' : ''}`}>
          <button type="button" onClick={() => onSelect(i)} disabled={i >= step}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            {label}
          </button>
          <i style={{ transform: `scaleX(${i < step ? 1 : i === step ? 0.5 : 0})` }} />
        </li>
      ))}
    </ol>
  );
}
