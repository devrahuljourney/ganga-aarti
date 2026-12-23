import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';

export default function Reveal({ as: Tag = 'div', children, className = '', delay = 0, y = 36, stagger = 0, start = 'top 88%', ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const targets = stagger ? ref.current.children : ref.current;
      gsap.from(targets, { y, opacity: 0, duration: 1.3, ease: 'power3.out', delay, stagger, scrollTrigger: { trigger: ref.current, start, once: true } });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
