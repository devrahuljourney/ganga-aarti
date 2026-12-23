import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import './SplitText.css';

export default function SplitText({ text = '', as: Tag = 'span', className = '', play, delay = 0, stagger = 0.035, start = 'top 86%' }) {
  const ref = useRef(null);
  const words = String(text).split(/\s+/).filter(Boolean);

  useGSAP(
    () => {
      const inner = ref.current.querySelectorAll('.st__i');
      if (play === false) {
        gsap.set(inner, { yPercent: 115 });
        return;
      }
      const vars = { yPercent: 115, duration: 1.3, ease: 'power4.out', stagger, delay };
      if (play === true) gsap.from(inner, vars);
      else gsap.from(inner, { ...vars, scrollTrigger: { trigger: ref.current, start, once: true } });
    },
    { scope: ref, dependencies: [text, play], revertOnUpdate: true }
  );

  return (
    <Tag ref={ref} className={`st ${className}`} aria-label={text}>
      {words.map((word, i) => (
        <span className="st__w" key={`${word}-${i}`} aria-hidden="true">
          <span className="st__i">{word}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
