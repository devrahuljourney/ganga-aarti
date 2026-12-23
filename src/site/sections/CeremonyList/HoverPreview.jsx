import { useEffect, useRef } from 'react';
import { gsap } from '../../../lib/gsap';

export default function HoverPreview({ items, active, scope }) {
  const ref = useRef(null);
  const move = useRef(null);

  useEffect(() => {
    const node = ref.current;
    const x = gsap.quickTo(node, 'x', { duration: 0.8, ease: 'power3.out' });
    const y = gsap.quickTo(node, 'y', { duration: 0.8, ease: 'power3.out' });
    const rotate = gsap.quickTo(node, 'rotate', { duration: 1, ease: 'power3.out' });
    let lastX = 0;
    move.current = event => {
      x(event.clientX);
      y(event.clientY);
      rotate(gsap.utils.clamp(-8, 8, (event.clientX - lastX) * 0.4));
      lastX = event.clientX;
    };
    const section = scope.current;
    const handler = event => move.current(event);
    section.addEventListener('mousemove', handler);
    return () => section.removeEventListener('mousemove', handler);
  }, [scope]);

  useEffect(() => {
    const node = ref.current;
    gsap.to(node.querySelector('.hp__frame'), { scale: active > -1 ? 1 : 0.6, opacity: active > -1 ? 1 : 0, duration: 0.7, ease: 'power3.out' });
    node.querySelectorAll('.hp__img').forEach((img, i) => {
      gsap.to(img, { opacity: i === active ? 1 : 0, scale: i === active ? 1 : 1.15, duration: 0.8, ease: 'power3.out' });
    });
  }, [active]);

  return (
    <div ref={ref} className="hp" aria-hidden="true">
      <div className="hp__frame">
        {items.map(item => (
          <img key={item.slug} className="hp__img" src={item.image} alt="" loading="lazy" />
        ))}
      </div>
    </div>
  );
}
