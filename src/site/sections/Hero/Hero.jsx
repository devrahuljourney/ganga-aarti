import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { scroller } from '../../../lib/scroller';
import { useSite } from '../../../context/SiteProvider';
import { useSmokeMood } from '../../components/Smoke/useSmokeMood';
import HeroCopy from './HeroCopy';
import HeroPromise from './HeroPromise';
import ScrollCue from './ScrollCue';
import './Hero.css';

const FULL = 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)';

export default function Hero() {
  const { content, ready } = useSite();
  const ref = useRef(null);
  useSmokeMood(ref, 'ghat');

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const mm = gsap.matchMedia();
      mm.add({ wide: '(min-width: 761px)', narrow: '(max-width: 760px)' }, ({ conditions }) => {
        const arch = conditions.wide ? 'inset(13% 34% 7% 34% round 900px 900px 0px 0px)' : 'inset(24% 9% 16% 9% round 900px 900px 0px 0px)';
        gsap.set(q('.hero__frame'), { clipPath: FULL });
        gsap
          .timeline({ scrollTrigger: { trigger: ref.current, start: 'top top', end: '+=170%', pin: true, scrub: 1 } })
          .to(q('.hero__copy'), { yPercent: -18, opacity: 0, filter: 'blur(12px)', duration: 0.35, ease: 'power2.in' }, 0)
          .to(q('.scroll-cue'), { opacity: 0, duration: 0.1 }, 0)
          .to(q('.hero__frame'), { clipPath: arch, duration: 0.6, ease: 'power2.inOut' }, 0.1)
          .to(q('.hero__video'), { scale: 1.02, duration: 0.6, ease: 'power2.inOut' }, 0.1)
          .to(q('.hero__shade'), { opacity: 0.25, duration: 0.5 }, 0.15)
          .to(q('.hero__torana'), { opacity: 1, scale: 1, duration: 0.5 }, 0.35)
          .from(q('.hero-promise__left .sw-inner'), { xPercent: -80, opacity: 0, filter: 'blur(10px)', stagger: 0.04, duration: 0.4 }, 0.45)
          .from(q('.hero-promise__right .sw-inner'), { xPercent: 80, opacity: 0, filter: 'blur(10px)', stagger: 0.04, duration: 0.4 }, 0.5)
          .to({}, { duration: 0.25 });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  useGSAP(
    () => {
      if (!ready) return;
      const q = gsap.utils.selector(ref);
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from(q('.hero__video'), { scale: 1.5, duration: 3.2, ease: 'power3.out' }, 0)
        .from(q('.hero__copy .eyebrow'), { opacity: 0, x: -40, duration: 1.4 }, 0.7)
        .from(q('.hero__title .sw-inner'), { yPercent: 120, rotate: 6, opacity: 0, filter: 'blur(16px)', stagger: 0.09, duration: 1.6 }, 0.8)
        .from(q('.hero__sub'), { opacity: 0, y: 30, duration: 1.4 }, 1.3)
        .from(q('.hero__actions > *'), { opacity: 0, y: 30, stagger: 0.1, duration: 1.2 }, 1.45)
        .from(q('.scroll-cue'), { opacity: 0, duration: 1 }, 1.8);
    },
    { scope: ref, dependencies: [ready] }
  );

  return (
    <section ref={ref} className="hero" id="top">
      <div className="hero__torana" aria-hidden="true" />
      <div className="hero__frame">
        <video className="hero__video" src={content.hero.video} poster={content.hero.poster} autoPlay muted loop playsInline preload="auto" />
        <div className="hero__shade" />
      </div>
      <HeroCopy onBook={() => scroller.to('#enquiry')} />
      <HeroPromise />
      <ScrollCue />
    </section>
  );
}
