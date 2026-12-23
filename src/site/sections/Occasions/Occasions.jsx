import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { scroller } from '../../../lib/scroller';
import { useSite } from '../../../context/SiteProvider';
import { useSmokeMood } from '../../components/Smoke/useSmokeMood';
import SplitWords from '../../components/SplitWords/SplitWords';
import OccasionCard from './OccasionCard';
import './Occasions.css';

export default function Occasions() {
  const { t, content, setOccasion } = useSite();
  const { items } = content.occasions;
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  useSmokeMood(ref, 'calm');

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap
        .timeline({ scrollTrigger: { trigger: q('.occasions__row')[0], start: 'top 80%' } })
        .from(q('.occasion'), { yPercent: 40, clipPath: 'inset(100% 0% 0% 0% round 300px 300px 22px 22px)', duration: 1.8, stagger: 0.06, ease: 'expo.out' })
        .from(q('.occasion .media-frame'), { scale: 1.5, duration: 2.2, stagger: 0.06, ease: 'expo.out' }, 0)
        .from(q('.occasion__index'), { opacity: 0, y: 20, stagger: 0.06, duration: 1 }, 0.6);
    },
    { scope: ref, dependencies: [items.length], revertOnUpdate: true }
  );

  const ask = id => {
    setOccasion(id);
    scroller.to('#enquiry');
  };

  return (
    <section ref={ref} className="occasions section" id="occasions">
      <header className="section-head">
        <span className="eyebrow">{t(content.occasions.eyebrow)}</span>
        <SplitWords as="h2" className="section-title" text={t(content.occasions.title)} />
      </header>
      <div className="occasions__row">
        {items.map((item, i) => (
          <OccasionCard key={item.id || i} index={i} item={item} active={i === active} onActivate={() => setActive(i)} onAsk={() => ask(item.id)} askLabel={t(content.occasions.ask)} />
        ))}
      </div>
    </section>
  );
}
