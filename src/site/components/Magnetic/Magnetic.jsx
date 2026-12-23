import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';

export default function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const node = ref.current;
      if (!window.matchMedia('(hover: hover)').matches) return;
      const moveX = gsap.quickTo(node, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      const moveY = gsap.quickTo(node, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      const move = event => {
        const box = node.getBoundingClientRect();
        moveX((event.clientX - box.left - box.width / 2) * strength);
        moveY((event.clientY - box.top - box.height / 2) * strength);
      };
      const leave = () => {
        moveX(0);
        moveY(0);
      };
      node.addEventListener('pointermove', move);
      node.addEventListener('pointerleave', leave);
      return () => {
        node.removeEventListener('pointermove', move);
        node.removeEventListener('pointerleave', leave);
      };
    },
    { scope: ref }
  );

  return (
    <span ref={ref} className="magnetic" style={{ display: 'inline-block' }}>
      {children}
    </span>
  );
}
