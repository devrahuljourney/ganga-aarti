import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import { useInView } from '../../../hooks/useInView';
import Reveal from '../../components/Reveal/Reveal';
import GangaLine from '../../art/GangaLine';
import './Testimonials.css';

const DURATION = 8;

export default function Testimonials() {
  const { content, t } = useSite();
  const { testimonials } = content;
  const items = testimonials.items;
  const [index, setIndex] = useState(0);
  const [inViewRef, inView] = useInView({ rootMargin: '0px' });
  const ref = useRef(null);
  const bar = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap.fromTo(q('.testi__quote .st__i'), { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power4.out', stagger: 0.012 });
      gsap.fromTo(q('.testi__meta'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.4 });
    },
    { scope: ref, dependencies: [index, t] }
  );

  useEffect(() => {
    if (!inView || items.length < 2) return undefined;
    const tween = gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, duration: DURATION, ease: 'none', onComplete: () => setIndex(i => (i + 1) % items.length) });
    return () => tween.kill();
  }, [index, inView, items.length]);

  const item = items[index] || items[0];
  if (!item) return null;
  const words = t(item.quote).split(/\s+/);

  return (
    <section ref={inViewRef} className="testi section theme-dark">
      <GangaLine from="left" to="left" />
      <div ref={ref} className="testi__inner container">
        <Reveal as="span" className="label label--center">
          {t(testimonials.label)}
        </Reveal>
        <span className="testi__mark" aria-hidden="true">
          “
        </span>
        <blockquote className="testi__quote" aria-live="polite">
          {words.map((word, i) => (
            <span className="st__w" key={`${index}-${i}`}>
              <span className="st__i">{word}</span>{' '}
            </span>
          ))}
        </blockquote>
        <p className="testi__meta">
          <b>{t(item.name)}</b>
          <span>{t(item.meta)}</span>
        </p>
        <div className="testi__tabs" role="tablist">
          {items.map((entry, i) => (
            <button key={i} role="tab" aria-selected={i === index} className={`testi__tab ${i === index ? 'is-active' : ''}`} onClick={() => setIndex(i)}>
              <span className="testi__tabname">{t(entry.name)}</span>
              <span className="testi__track">{i === index && <i ref={bar} />}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
