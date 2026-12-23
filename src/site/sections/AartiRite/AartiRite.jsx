import { useMemo, useRef, useState } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import SplitText from '../../components/SplitText/SplitText';
import Reveal from '../../components/Reveal/Reveal';
import { buildAartiPath } from '../../art/aartiPath';
import RiteSteps from './RiteSteps';
import './AartiRite.css';

const TOTAL = 14;

export default function AartiRite() {
  const { content, t } = useSite();
  const { rite } = content;
  const ref = useRef(null);
  const { d, bounds } = useMemo(() => buildAartiPath(), []);
  const [step, setStep] = useState(-1);
  const counts = rite.steps.map(s => Number(s.count) || 0);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const path = q('.rite__path')[0];
      const dots = q('.rite__dot, .rite__glow');
      const count = q('.rite__count b')[0];
      const length = path.getTotalLength();
      const marks = bounds.slice(0, -1);
      const loopsBefore = counts.map((_, i) => counts.slice(0, i).reduce((a, b) => a + b, 0));

      const render = progress => {
        path.style.strokeDashoffset = String(1 - progress);
        const point = path.getPointAtLength(length * progress);
        dots.forEach(node => {
          node.setAttribute('cx', point.x);
          node.setAttribute('cy', point.y);
        });
        let index = -1;
        marks.forEach((mark, i) => {
          if (progress > mark + 0.0005) index = i;
        });
        setStep(index);
        if (index < 0) {
          count.textContent = '00';
          return;
        }
        const span = bounds[index + 1] - bounds[index];
        const within = span ? (progress - bounds[index]) / span : 0;
        const loops = loopsBefore[index] + Math.min(counts[index], Math.ceil(within * counts[index]));
        count.textContent = String(Math.min(TOTAL, loops)).padStart(2, '0');
      };

      render(0);
      const state = { p: 0 };
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        gsap.to(state, { p: 1, ease: 'none', onUpdate: () => render(state.p), scrollTrigger: { trigger: ref.current, start: 'top top', end: '+=260%', pin: true, scrub: 0.8, anticipatePin: 1 } });
      });
      mm.add('(max-width: 899px)', () => {
        gsap.to(state, { p: 1, ease: 'none', onUpdate: () => render(state.p), scrollTrigger: { trigger: q('.rite__visual')[0], start: 'top 70%', end: 'bottom 20%', scrub: 0.8 } });
      });
      gsap.from(q('.rite__photo'), { opacity: 0, scale: 1.1, duration: 2, scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true } });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [counts.join()], revertOnUpdate: true }
  );

  return (
    <section ref={ref} className="rite theme-dark">
      <div className="rite__inner">
        <div className="rite__text">
          <Reveal as="span" className="label">
            {t(rite.label)}
          </Reveal>
          <SplitText as="h2" className="display-2" text={t(rite.title)} />
          <Reveal as="p" className="lead">
            {t(rite.sub)}
          </Reveal>
          <RiteSteps steps={rite.steps} active={step} />
        </div>
        <div className="rite__visual">
          <div className="rite__photo">
            <img src={rite.image} alt="" loading="lazy" />
          </div>
          <svg className="rite__svg" viewBox="20 30 360 540" fill="none" aria-hidden="true">
            <path className="rite__ghost" d={d} />
            <path className="rite__path" d={d} pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
            <circle className="rite__glow" r="10" />
            <circle className="rite__dot" r="3.5" />
          </svg>
          <p className="rite__count">
            <b>00</b>
            <span>/ {TOTAL}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
