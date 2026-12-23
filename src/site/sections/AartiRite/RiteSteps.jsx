import { useSite } from '../../../context/SiteProvider';

export default function RiteSteps({ steps, active }) {
  const { t } = useSite();

  return (
    <ol className="rite__steps">
      {steps.map((step, i) => (
        <li key={i} className={`rite__step ${i === active ? 'is-active' : ''} ${i < active ? 'is-done' : ''}`}>
          <span className="rite__times">×{step.count}</span>
          <div>
            <h3>{t(step.where)}</h3>
            <p>{t(step.text)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
