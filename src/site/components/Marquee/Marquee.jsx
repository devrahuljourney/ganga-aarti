import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../../lib/gsap';
import './Marquee.css';

export default function Marquee({ items = [], reverse = false, speed = 40, className = '' }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const track = ref.current.querySelector('.marquee__track');
      const loop = gsap.fromTo(track, { xPercent: reverse ? -50 : 0 }, { xPercent: reverse ? 0 : -50, duration: speed, ease: 'none', repeat: -1 });
      const skew = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3.out' });
      const trigger = ScrollTrigger.create({
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: self => {
          const velocity = gsap.utils.clamp(-3000, 3000, self.getVelocity());
          gsap.to(loop, { timeScale: (1 + Math.abs(velocity) / 220) * (velocity < 0 ? -1 : 1), duration: 0.2, overwrite: true });
          skew(velocity / -260);
        },
        onLeave: () => gsap.to(loop, { timeScale: 1 }),
        onLeaveBack: () => gsap.to(loop, { timeScale: 1 })
      });
      const settle = setInterval(() => {
        if (Math.abs(trigger.getVelocity()) < 10) {
          gsap.to(loop, { timeScale: loop.timeScale() < 0 ? -1 : 1, duration: 1.2 });
          skew(0);
        }
      }, 250);
      return () => clearInterval(settle);
    },
    { scope: ref, dependencies: [items.join('|')], revertOnUpdate: true }
  );

  const row = items.map((item, i) => (
    <span className="marquee__item" key={i}>
      {item}
      <svg className="marquee__mark" viewBox="0 0 20 30" aria-hidden="true">
        <path d="M10 30 C2 24 0 12 10 0 C20 12 18 24 10 30 Z" />
      </svg>
    </span>
  ));

  return (
    <div ref={ref} className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee__track">
        <div className="marquee__row">{row}</div>
        <div className="marquee__row">{row}</div>
      </div>
    </div>
  );
}
