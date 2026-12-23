import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';

export default function LeadPortrait({ src, alt }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 80%' } })
        .from(q('.lead-portrait__arch'), { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0px 0px)', duration: 1.8, ease: 'expo.inOut' })
        .from(q('img'), { scale: 1.5, duration: 2.4, ease: 'expo.out' }, 0.3)
        .from(q('.lead-portrait__ring'), { scale: 0.6, opacity: 0, duration: 1.6, ease: 'expo.out' }, 0.6);
      gsap.fromTo(q('img'), { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    },
    { scope: ref }
  );

  return (
    <figure ref={ref} className="lead-portrait">
      <span className="lead-portrait__ring" aria-hidden="true" />
      <div className="lead-portrait__arch" style={{ clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0px 0px)' }}>
        <img src={src} alt={alt} loading="lazy" />
      </div>
    </figure>
  );
}
