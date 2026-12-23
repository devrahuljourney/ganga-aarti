import { useMemo, useRef } from 'react';
import { buildSkyline } from './skylinePath';
import { useDraw } from './useDraw';

export default function Skyline({ className = '', play = true, scrub = false }) {
  const ref = useRef(null);
  const d = useMemo(() => buildSkyline(1440), []);
  useDraw(ref, { scrub, duration: 3.2, start: scrub ? 'top bottom' : 'top 95%', end: 'bottom 80%', dependencies: [play] });

  return (
    <svg ref={ref} className={`skyline ${className}`} viewBox="0 0 1440 160" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
      <path data-draw pathLength="1" d={d} stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" style={{ opacity: play ? 1 : 0 }} />
    </svg>
  );
}
