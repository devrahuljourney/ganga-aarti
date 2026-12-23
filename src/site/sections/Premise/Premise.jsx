import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import LotusMandala from '../../art/LotusMandala';
import GangaLine from '../../art/GangaLine';
import Reveal from '../../components/Reveal/Reveal';
import './Premise.css';

export default function Premise() {
  const { content, t } = useSite();
  const { premise } = content;
  const ref = useRef(null);
  const words = t(premise.quote).split(/\s+/);

  useGSAP(
    () => {
      gsap.fromTo(
        ref.current.querySelectorAll('.premise__word'),
        { opacity: 0.16 },
        { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: ref.current.querySelector('.premise__quote'), start: 'top 78%', end: 'bottom 45%', scrub: 0.6 } }
      );
    },
    { scope: ref, dependencies: [words.join(' ')], revertOnUpdate: true }
  );

  return (
    <section ref={ref} className="premise section theme-light">
      <GangaLine from="left" to="right" />
      <LotusMandala className="premise__lotus" />
      <div className="premise__inner container">
        <Reveal as="span" className="label label--center">
          {t(premise.label)}
        </Reveal>
        <blockquote className="premise__quote">
          {words.map((word, i) => (
            <span className="premise__word" key={i}>
              {word}{' '}
            </span>
          ))}
        </blockquote>
        <Reveal as="p" className="premise__by">
          {t(premise.by)}
        </Reveal>
      </div>
    </section>
  );
}
