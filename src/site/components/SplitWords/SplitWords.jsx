import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import './SplitWords.css';

export default function SplitWords({ text = '', as: Tag = 'span', className = '', reveal = 'scroll', delay = 0, stagger = 0.06, start = 'top 85%' }) {
  const ref = useRef(null);
  const words = String(text).split(/\s+/).filter(Boolean);

  useGSAP(
    () => {
      if (reveal !== 'scroll') return;
      gsap.from(ref.current.querySelectorAll('.sw-inner'), {
        yPercent: 115,
        rotate: 5,
        opacity: 0,
        filter: 'blur(10px)',
        duration: 1.3,
        stagger,
        delay,
        ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start, once: true }
      });
    },
    { scope: ref, dependencies: [text], revertOnUpdate: true }
  );

  return (
    <Tag ref={ref} className={`split-words ${className}`} aria-label={text}>
      {words.map((word, index) => (
        <span className="sw" key={`${word}-${index}`} style={{ '--i': index }} aria-hidden="true">
          <span className="sw-inner">{word}</span>
          {index < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
