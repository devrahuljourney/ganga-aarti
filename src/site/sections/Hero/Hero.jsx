import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { scroller } from '../../../lib/scroller';
import { useSite } from '../../../context/SiteProvider';
import SplitText from '../../components/SplitText/SplitText';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';
import Skyline from '../../art/Skyline';
import './Hero.css';

export default function Hero() {
  const { content, t, ready } = useSite();
  const { hero, ui } = content;
  const ref = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap.to(q('.hero__media'), { scale: 1.12, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to(q('.hero__shade'), { opacity: 0.9, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to(q('.hero__content'), { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: { trigger: ref.current, start: '20% top', end: '85% top', scrub: true } });
      if (!ready) {
        gsap.set(q('.hero__fade'), { opacity: 0 });
        return;
      }
      gsap
        .timeline({ delay: 0.25 })
        .fromTo(q('.hero__media'), { scale: 1.2 }, { scale: 1, duration: 2.8, ease: 'power3.out', immediateRender: false })
        .fromTo(q('.hero__fade'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, stagger: 0.12 }, 0.9)
        .fromTo(q('.hero__cue-line'), { scaleY: 0 }, { scaleY: 1, duration: 1.2, ease: 'power3.inOut' }, 1.6);
    },
    { scope: ref, dependencies: [ready] }
  );

  return (
    <section ref={ref} className="hero theme-dark">
      <div className="hero__frame">
        <video className="hero__media" src={hero.video} poster={hero.poster} autoPlay muted loop playsInline preload="auto" />
        <div className="hero__shade" />
      </div>
      <div className="hero__content">
        <span className="label label--center hero__fade">{t(hero.eyebrow)}</span>
        <h1 className="hero__title display-1">
          <SplitText text={t(hero.title)} play={ready} delay={0.5} />
          <SplitText className="accent" text={t(hero.title2)} play={ready} delay={0.75} />
        </h1>
        <p className="hero__sub hero__fade">{t(hero.sub)}</p>
        <div className="hero__actions hero__fade">
          <TransitionLink to="/contact" className="btn btn--primary">
            {t(ui.book)}
            <Icon name="arrow" />
          </TransitionLink>
          <TransitionLink to="/ceremonies" className="btn btn--ghost">
            {t(ui.explore)}
          </TransitionLink>
        </div>
      </div>
      <button className="hero__cue hero__fade" onClick={() => scroller.to(window.innerHeight)} aria-label="Scroll">
        <span className="hero__cue-line" />
      </button>
      <Skyline className="hero__skyline" play={ready} />
    </section>
  );
}
