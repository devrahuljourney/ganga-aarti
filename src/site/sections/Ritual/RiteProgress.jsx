export default function RiteProgress({ count, active, labels }) {
  return (
    <ol className="rite-progress">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className={i <= active ? 'is-done' : ''} aria-current={i === active ? 'step' : undefined}>
          <span className="rite-progress__dot" />
          <span className="rite-progress__label">{labels[i]}</span>
        </li>
      ))}
    </ol>
  );
}
