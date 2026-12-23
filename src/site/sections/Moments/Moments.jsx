import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import { useSmokeMood } from '../../components/Smoke/useSmokeMood';
import SplitWords from '../../components/SplitWords/SplitWords';
import MomentCard from './MomentCard';
import './Moments.css';

export default function Moments() {
  const { t, content } = useSite();
  const { items } = content.moments;
  const ref = useRef(null);
  useSmokeMood(ref, 'calm');

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const track = q('.moments__track')[0];
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 1, invalidateOnRefresh: true }
      });
      gsap.to(q('.moments__bar span'), { scaleX: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: () => `+=${distance()}`, scrub: true } });
      q('.moment').forEach((card, i) => {
        const media = card.querySelector('.media-frame > *');
        gsap.fromTo(media, { xPercent: -10 }, { xPercent: 10, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true } });
        gsap.from(card, { rotate: i % 2 ? 6 : -6, yPercent: i % 2 ? 14 : -14, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: slide, start: 'left right', end: 'center center', scrub: true } });
      });
    },
    { scope: ref, dependencies: [items.length], revertOnUpdate: true }
  );

  return (
    <section ref={ref} className="moments" id="moments">
      <div className="moments__ghost deva" aria-hidden="true">
        {t(content.moments.eyebrow)}
      </div>
      <div className="moments__track">
        <header className="moments__head">
          <span className="eyebrow">{t(content.moments.eyebrow)}</span>
          <SplitWords as="h2" className="section-title" text={t(content.moments.title)} />
        </header>
        {items.map((item, i) => (
          <MomentCard key={`${item.src}-${i}`} item={item} index={i} caption={t(item.caption)} />
        ))}
      </div>
      <div className="moments__bar" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
