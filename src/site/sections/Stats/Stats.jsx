import { useSite } from '../../../context/SiteProvider';
import Counter from '../../components/Counter/Counter';
import Reveal from '../../components/Reveal/Reveal';
import './Stats.css';

export default function Stats() {
  const { content, t } = useSite();

  return (
    <section className="stats theme-light">
      <Reveal className="stats__row container" stagger={0.1}>
        {content.stats.items.map((item, i) => (
          <div className="stats__item" key={i}>
            <Counter className="stats__value" value={Number(item.value) || 0} suffix={item.suffix} />
            <span className="stats__label">{t(item.label)}</span>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
