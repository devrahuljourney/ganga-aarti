import { useSite } from '../../../context/SiteProvider';

export default function FactList({ facts = [] }) {
  const { t } = useSite();

  return (
    <dl className="facts">
      {facts.map((fact, i) => (
        <div className="facts__row" key={i}>
          <dt>{t(fact.label)}</dt>
          <dd>{t(fact.value)}</dd>
        </div>
      ))}
    </dl>
  );
}
