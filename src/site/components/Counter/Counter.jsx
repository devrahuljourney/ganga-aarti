import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';

export default function Counter({ value, suffix = '', className = '' }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const state = { n: 0 };
      ref.current.textContent = `0${suffix}`;
      gsap.to(state, {
        n: value,
        duration: 2.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
        onUpdate: () => {
          ref.current.textContent = `${Math.round(state.n)}${suffix}`;
        }
      });
    },
    { scope: ref, dependencies: [value, suffix], revertOnUpdate: true }
  );

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}
