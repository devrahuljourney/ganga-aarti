import { gsap, ScrollTrigger, useGSAP } from '../../../lib/gsap';
import { SMOKE_MOODS, smokeState } from './smokeState';

export function setSmokeMood(name, duration = 1.6) {
  const mood = SMOKE_MOODS[name];
  if (!mood) return;
  gsap.to(smokeState, { amount: mood.amount, duration, ease: 'sine.inOut', overwrite: 'auto' });
  gsap.to(smokeState.tintA, { 0: mood.tintA[0], 1: mood.tintA[1], 2: mood.tintA[2], duration, ease: 'sine.inOut', overwrite: 'auto' });
  gsap.to(smokeState.tintB, { 0: mood.tintB[0], 1: mood.tintB[1], 2: mood.tintB[2], duration, ease: 'sine.inOut', overwrite: 'auto' });
}

export function useSmokeMood(ref, mood) {
  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 55%',
        end: 'bottom 45%',
        onToggle: self => self.isActive && setSmokeMood(mood)
      });
    },
    { scope: ref }
  );
}
