import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import MediaFrame from '../MediaFrame/MediaFrame';
import './RevealImage.css';

export default function RevealImage({ src, poster, alt = '', className = '', parallax = true, eager = false, from = 'bottom' }) {
  const ref = useRef(null);
  const start = { bottom: 'inset(100% 0% 0% 0%)', left: 'inset(0% 100% 0% 0%)', right: 'inset(0% 0% 0% 100%)' }[from];

  useGSAP(
    () => {
      const inner = ref.current.querySelector('.ri__inner');
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } })
        .fromTo(ref.current, { clipPath: start }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.inOut' })
        .from(inner, { scale: 1.3, duration: 2, ease: 'power3.out' }, 0.1);
      if (parallax) {
        gsap.fromTo(inner, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      }
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={`ri ${className}`}>
      <div className="ri__inner">
        <MediaFrame src={src} poster={poster} alt={alt} eager={eager} />
      </div>
    </div>
  );
}
