import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import SectionHead from '../../components/SectionHead/SectionHead';
import LineIcon from '../../art/LineIcon';
import GangaLine from '../../art/GangaLine';
import './Process.css';

export default function Process() {
  const { content, t } = useSite();
  const { process } = content;
  const ref = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const trigger = { trigger: q('.process__steps')[0], start: 'top 80%', once: true };
      gsap.fromTo(q('.process__track'), { scaleX: 0 }, { scaleX: 1, duration: 2.4, ease: 'power2.inOut', scrollTrigger: trigger });
      gsap.from(q('.process__step'), { y: 40, opacity: 0, duration: 1.2, stagger: 0.18, scrollTrigger: trigger });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="process section theme-light">
      <GangaLine from="right" to="left" />
      <div className="container">
        <SectionHead label={t(process.label)} title={t(process.title)} align="center" />
        <div className="process__steps">
          <span className="process__track" />
          {process.steps.map((step, i) => (
            <article className="process__step" key={i}>
              <div className="process__icon">
                <LineIcon name={step.icon} size={44} />
              </div>
              <span className="process__n">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="display-4">{t(step.title)}</h3>
              <p className="muted">{t(step.text)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
