import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { LOTUS_LAYERS } from './lotusPath';
import { useDraw } from './useDraw';

export default function LotusMandala({ className = '' }) {
  const ref = useRef(null);
  useDraw(ref, { scrub: true, start: 'top 90%', end: 'center 45%', stagger: 0.004 });

  useGSAP(
    () => {
      gsap.fromTo(ref.current, { rotate: -25 }, { rotate: 25, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    },
    { scope: ref }
  );

  return (
    <svg ref={ref} className={`lotus ${className}`} viewBox="-300 -300 600 600" fill="none" stroke="currentColor" strokeWidth="0.8" aria-hidden="true">
      {LOTUS_LAYERS.map((layer, li) => {
        if (layer.circles) return layer.circles.map(r => <circle key={`c${li}${r}`} data-draw pathLength="1" r={r} />);
        if (layer.dot) {
          return Array.from({ length: layer.count }, (_, i) => {
            const angle = (i / layer.count) * Math.PI * 2;
            return <circle key={`d${li}${i}`} cx={Math.cos(angle) * layer.dot} cy={Math.sin(angle) * layer.dot} r="1.4" fill="currentColor" stroke="none" />;
          });
        }
        return Array.from({ length: layer.count }, (_, i) => (
          <path key={`p${li}${i}`} data-draw pathLength="1" d={layer.d} transform={`rotate(${(i * 360) / layer.count + layer.offset})`} />
        ));
      })}
    </svg>
  );
}
