import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import SectionHead from '../../components/SectionHead/SectionHead';
import GangaLine from '../../art/GangaLine';
import './Cities.css';

export default function Cities() {
  const { content, lang, t } = useSite();
  const { cities } = content;
  const list = lang === 'en' && cities.itemsEn?.length ? cities.itemsEn : cities.items;
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(ref.current.querySelectorAll('.cities__name'), { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: ref.current.querySelector('.cities__list'), start: 'top 80%', end: 'bottom 55%', scrub: 0.6 } });
    },
    { scope: ref, dependencies: [list.join()], revertOnUpdate: true }
  );

  return (
    <section ref={ref} className="cities section theme-light">
      <GangaLine from="left" to="right" />
      <div className="container">
        <SectionHead label={t(cities.label)} title={t(cities.title)} align="center" />
        <p className="cities__list">
          {list.map((city, i) => (
            <span key={city}>
              <span className="cities__name">{city}</span>
              {i < list.length - 1 && <i aria-hidden="true"> ✦ </i>}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
