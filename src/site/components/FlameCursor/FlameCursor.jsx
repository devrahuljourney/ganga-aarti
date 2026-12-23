import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useFinePointer } from '../../../hooks/useFinePointer';
import './FlameCursor.css';

const INTERACTIVE = 'a, button, select, input, textarea, label, [data-cursor]';

export default function FlameCursor() {
  const fine = useFinePointer();
  const ref = useRef(null);

  useGSAP(
    () => {
      if (!fine) return;
      const node = ref.current;
      const moveX = gsap.quickTo(node, 'x', { duration: 0.28, ease: 'power3.out' });
      const moveY = gsap.quickTo(node, 'y', { duration: 0.28, ease: 'power3.out' });
      const lean = gsap.quickTo(node.firstChild, 'rotate', { duration: 0.5, ease: 'power2.out' });
      let lastX = 0;
      let shown = false;
      const move = event => {
        if (!shown) {
          shown = true;
          gsap.set(node, { x: event.clientX, y: event.clientY });
          gsap.to(node, { opacity: 1, duration: 0.4 });
        }
        moveX(event.clientX);
        moveY(event.clientY);
        lean(gsap.utils.clamp(-35, 35, (lastX - event.clientX) * 1.4));
        lastX = event.clientX;
        node.classList.toggle('is-hover', Boolean(event.target.closest?.(INTERACTIVE)));
      };
      const hide = () => gsap.to(node, { opacity: 0, duration: 0.3 });
      const show = () => gsap.to(node, { opacity: 1, duration: 0.3 });
      window.addEventListener('pointermove', move);
      document.addEventListener('pointerleave', hide);
      document.addEventListener('pointerenter', show);
      document.documentElement.classList.add('has-flame');
      return () => {
        window.removeEventListener('pointermove', move);
        document.removeEventListener('pointerleave', hide);
        document.removeEventListener('pointerenter', show);
        document.documentElement.classList.remove('has-flame');
      };
    },
    { dependencies: [fine] }
  );

  if (!fine) return null;

  return (
    <div ref={ref} className="flame-cursor" aria-hidden="true">
      <div className="flame-cursor__body">
        <span className="flame-cursor__halo" />
        <span className="flame-cursor__outer" />
        <span className="flame-cursor__inner" />
      </div>
    </div>
  );
}
