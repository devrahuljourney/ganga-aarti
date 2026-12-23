import { gsap, useGSAP } from '../../lib/gsap';

export function useDraw(ref, { selector = '[data-draw]', scrub = false, start = 'top 85%', end = 'bottom 60%', duration = 2.4, stagger = 0.02, dependencies = [] } = {}) {
  useGSAP(
    () => {
      const paths = ref.current.querySelectorAll(selector);
      gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.to(paths, {
        strokeDashoffset: 0,
        ease: scrub ? 'none' : 'power2.inOut',
        duration,
        stagger,
        scrollTrigger: scrub ? { trigger: ref.current, start, end, scrub: 1 } : { trigger: ref.current, start, once: true }
      });
    },
    { scope: ref, dependencies, revertOnUpdate: true }
  );
}
