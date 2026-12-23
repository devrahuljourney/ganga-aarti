import { useRef } from 'react';
import { useDraw } from './useDraw';

export default function AlpanaDivider({ className = '' }) {
  const ref = useRef(null);
  useDraw(ref, { duration: 1.8, stagger: 0.08 });

  return (
    <svg ref={ref} className={`alpana ${className}`} viewBox="0 0 600 40" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <path data-draw pathLength="1" d="M270 20 H40" />
      <path data-draw pathLength="1" d="M330 20 H560" />
      <path data-draw pathLength="1" d="M300 34 C292 28 291 18 300 6 C309 18 308 28 300 34 Z" />
      <path data-draw pathLength="1" d="M300 34 C290 33 282 27 280 18 C289 19 296 25 300 34" />
      <path data-draw pathLength="1" d="M300 34 C310 33 318 27 320 18 C311 19 304 25 300 34" />
      {[60, 110, 160, 210, 390, 440, 490, 540].map(x => (
        <circle key={x} cx={x} cy="20" r="2" fill="currentColor" stroke="none" />
      ))}
      <circle cx="20" cy="20" r="3" />
      <circle cx="580" cy="20" r="3" />
    </svg>
  );
}
