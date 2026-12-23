import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import './GangaLine.css';

const gutter = width => Math.max(14, Math.min(44, width * 0.026));

export default function GangaLine({ from = 'left', to = 'left', bend = 160 }) {
  const ref = useRef(null);
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const node = ref.current;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setBox(current => (Math.abs(current.w - width) > 1 || Math.abs(current.h - height) > 1 ? { w: width, h: height } : current));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const g = gutter(box.w);
  const x = side => (side === 'left' ? g : box.w - g);
  const x0 = x(from);
  const x1 = x(to);
  const b = Math.min(bend, box.h * 0.3);
  const d = box.w ? `M ${x0} 0 C ${x0} ${b * 0.6} ${x1} ${b * 0.4} ${x1} ${b} L ${x1} ${box.h}` : '';

  useGSAP(
    () => {
      if (!d) return;
      const path = ref.current.querySelector('path');
      gsap.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'bottom 75%', scrub: 0.6 } });
    },
    { scope: ref, dependencies: [d], revertOnUpdate: true }
  );

  return (
    <div ref={ref} className="ganga" aria-hidden="true">
      {d && (
        <svg width={box.w} height={box.h} viewBox={`0 0 ${box.w} ${box.h}`} fill="none">
          <path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
        </svg>
      )}
    </div>
  );
}
