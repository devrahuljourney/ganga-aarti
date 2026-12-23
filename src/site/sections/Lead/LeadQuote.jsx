import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';

export default function LeadQuote({ text }) {
  const ref = useRef(null);
  const words = text.split(/\s+/);

  useGSAP(
    () => {
      gsap.fromTo(
        ref.current.querySelectorAll('span'),
        { opacity: 0.12, filter: 'blur(3px)' },
        { opacity: 1, filter: 'blur(0px)', stagger: 0.1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 45%', scrub: true } }
      );
    },
    { scope: ref, dependencies: [text], revertOnUpdate: true }
  );

  return (
    <blockquote ref={ref} className="lead-quote">
      {words.map((word, i) => (
        <span key={i}>{word} </span>
      ))}
    </blockquote>
  );
}
