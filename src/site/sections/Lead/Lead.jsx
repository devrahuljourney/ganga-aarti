import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import { useSmokeMood } from '../../components/Smoke/useSmokeMood';
import Mandala from '../../components/Mandala/Mandala';
import SplitWords from '../../components/SplitWords/SplitWords';
import LeadPortrait from './LeadPortrait';
import LeadQuote from './LeadQuote';
import Magnetic from '../../components/Magnetic/Magnetic';
import Icon from '../../components/Icon/Icon';
import './Lead.css';

export default function Lead() {
  const { t, content } = useSite();
  const ref = useRef(null);
  useSmokeMood(ref, 'rani');
  const phone = content.contact.phone.replace(/\s/g, '');

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const paths = q('.lead__mandala circle, .lead__mandala path');
      gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.to(paths, { strokeDashoffset: 0, stagger: 0.004, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'center center', scrub: 1 } });
      gsap.fromTo(q('.lead__mandala'), { rotate: -40 }, { rotate: 40, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from(q('.lead__copy > p, .lead__copy .lead__cta'), { opacity: 0, y: 40, stagger: 0.12, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: q('.lead__copy')[0], start: 'top 75%' } });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="lead section" id="pandit">
      <Mandala className="lead__mandala" />
      <div className="lead__grid">
        <LeadPortrait src={content.lead.image} alt={t(content.lead.title)} />
        <div className="lead__copy">
          <span className="eyebrow">{t(content.lead.eyebrow)}</span>
          <SplitWords as="h2" className="section-title" text={t(content.lead.title)} />
          <p>{t(content.lead.a)}</p>
          <p>{t(content.lead.b)}</p>
          <div className="lead__cta">
            <Magnetic>
              <a className="btn btn--ghost" href={`tel:${phone}`}>
                <Icon name="phone" size={16} />
                {t(content.ui.call)}
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
      <LeadQuote text={t(content.lead.quote)} />
    </section>
  );
}
