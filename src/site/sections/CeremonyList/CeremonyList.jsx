import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import { useFinePointer } from '../../../hooks/useFinePointer';
import SectionHead from '../../components/SectionHead/SectionHead';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';
import GangaLine from '../../art/GangaLine';
import CeremonyRow from './CeremonyRow';
import HoverPreview from './HoverPreview';
import './CeremonyList.css';

export default function CeremonyList() {
  const { content, t } = useSite();
  const { ceremonies, ui } = content;
  const fine = useFinePointer();
  const ref = useRef(null);
  const [active, setActive] = useState(-1);

  useGSAP(
    () => {
      gsap.from(ref.current.querySelectorAll('.crow'), { y: 40, opacity: 0, duration: 1.2, stagger: 0.08, scrollTrigger: { trigger: ref.current.querySelector('.clist__rows'), start: 'top 82%', once: true } });
      gsap.from(ref.current.querySelectorAll('.crow__rule'), { scaleX: 0, duration: 1.6, ease: 'power3.inOut', stagger: 0.08, scrollTrigger: { trigger: ref.current.querySelector('.clist__rows'), start: 'top 82%', once: true } });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="clist section theme-dark">
      <GangaLine from="right" to="right" />
      <div className="container">
        <SectionHead
          label={t(ceremonies.label)}
          title={t(ceremonies.title)}
          sub={t(ceremonies.sub)}
          aside={
            <TransitionLink to="/ceremonies" className="text-link">
              {t(ui.viewAll)}
              <Icon name="arrow" />
            </TransitionLink>
          }
        />
        <div className="clist__rows" onMouseLeave={() => setActive(-1)}>
          {ceremonies.items.map((item, i) => (
            <CeremonyRow key={item.slug} item={item} index={i} active={active === i} dimmed={active > -1 && active !== i} onEnter={() => setActive(i)} />
          ))}
        </div>
      </div>
      {fine && <HoverPreview items={ceremonies.items} active={active} scope={ref} />}
    </section>
  );
}
