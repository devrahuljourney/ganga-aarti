import { useId, useRef } from 'react';
import { archPath } from './toranaPath';
import { useDraw } from './useDraw';

const W = 400;
const H = 560;

export default function Torana({ children, className = '' }) {
  const ref = useRef(null);
  const id = `arch${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  useDraw(ref, { duration: 2.6, stagger: 0.25, start: 'top 80%' });

  return (
    <div ref={ref} className={`torana ${className}`}>
      <svg className="torana__clipdef" width="0" height="0" aria-hidden="true">
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path d={`${archPath(0, 0, 1, 1, 0.3)} Z`} />
        </clipPath>
      </svg>
      <div className="torana__media" style={{ clipPath: `url(#${id})` }}>
        {children}
      </div>
      <svg className="torana__lines" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path data-draw pathLength="1" d={archPath(12, 12, W - 12, H - 1, 0.3)} />
        <path data-draw pathLength="1" d={archPath(2, 2, W - 2, H - 1, 0.3)} />
        <path data-draw pathLength="1" d="M200 2 V-16" />
        <circle data-draw pathLength="1" cx="200" cy="-22" r="5" />
      </svg>
    </div>
  );
}
