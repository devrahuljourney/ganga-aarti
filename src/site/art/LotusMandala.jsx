import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';
import { createRangoli, THEMES } from './rangoli';

// The same pen-drawn rangoli as the splash, with scroll as the pen:
// scrolling draws it stroke by stroke, and finishing it sends a ring of light through it.
export default function LotusMandala({ className = '', theme = 'light', start = 'top 90%', end = 'center 45%' }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const canvas = ref.current;
      const r = createRangoli(canvas, canvas, THEMES[theme]);
      const s = r.state;
      const target = { drawn: 0, rotate: 0 };
      const resize = () => {
        r.resize();
        r.render(0, gsap.ticker.time);
      };
      const observer = new ResizeObserver(resize);
      observer.observe(canvas);

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        s.drawn = 1;
        resize();
        return () => observer.disconnect();
      }

      let lit = false;
      const loop = (time, deltaMs) => {
        const dt = Math.min(deltaMs / 1000, 0.05);
        const k = 1 - Math.exp(-dt * 6);
        const gap = target.drawn - s.drawn;
        s.drawn = Math.abs(gap) < 0.0005 ? target.drawn : s.drawn + gap * k;
        s.rotate += (target.rotate - s.rotate) * k;

        if (!lit && s.drawn >= 0.999) {
          lit = true;
          gsap.fromTo(s, { wave: 0 }, { wave: 1, duration: 1.6, ease: 'power2.inOut' });
          gsap.to(s, { bloom: 1, duration: 1.2, ease: 'power2.out' });
        } else if (lit && s.drawn < 0.97) {
          lit = false;
          gsap.killTweensOf(s, 'wave,bloom');
          s.wave = 0;
          gsap.to(s, { bloom: 0, duration: 0.6 });
        }

        const moving = Math.abs(gap) > 0.0005 || Math.abs(target.rotate - s.rotate) > 0.0001 || r.busy() || gsap.isTweening(s);
        if (moving) r.render(dt, time);
      };

      ScrollTrigger.create({
        trigger: canvas,
        start,
        end,
        onUpdate: self => (target.drawn = self.progress),
        onRefresh: self => (target.drawn = self.progress)
      });
      ScrollTrigger.create({
        trigger: canvas,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: self => (target.rotate = ((self.progress * 50 - 25) * Math.PI) / 180),
        onToggle: self => (self.isActive ? gsap.ticker.add(loop) : gsap.ticker.remove(loop))
      });

      return () => {
        gsap.ticker.remove(loop);
        observer.disconnect();
      };
    },
    { scope: ref }
  );

  return <canvas ref={ref} className={`lotus ${className}`} aria-hidden="true" />;
}
