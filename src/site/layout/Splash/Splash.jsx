import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { scroller } from '../../../lib/scroller';
import { useSite } from '../../../context/SiteProvider';
import { useAssetProgress } from './useAssetProgress';
import './Splash.css';

export default function Splash({ onReveal, onDone }) {
  const { t, content } = useSite();
  const ref = useRef(null);
  const state = useRef({ shown: 0, target: 0, intro: null, finished: false });
  const repeat = useRef(Boolean(sessionStorage.getItem('kj-splash')));

  const finish = () => {
    const s = state.current;
    if (s.finished) return;
    s.finished = true;
    const q = gsap.utils.selector(ref);
    gsap
      .timeline({
        onComplete: () => {
          sessionStorage.setItem('kj-splash', '1');
          scroller.start();
          onDone();
        }
      })
      .to(q('.splash__count, .splash__skip'), { opacity: 0, duration: 0.4 })
      .to(q('.splash__mark'), { yPercent: -40, opacity: 0, duration: 0.8, ease: 'power3.in' }, 0)
      .to(q('.splash__line'), { top: '100%', duration: 1, ease: 'power3.inOut' }, 0.3)
      .call(onReveal, null, 0.9)
      .to(ref.current, { yPercent: -100, duration: 1.2, ease: 'power4.inOut' }, 1.05)
      .to(q('.splash__line'), { opacity: 0, duration: 0.4 }, 1.9);
  };

  const tick = () => {
    const s = state.current;
    const node = ref.current?.querySelector('.splash__count span');
    if (!node) return;
    node.textContent = String(Math.round(s.shown * 100)).padStart(2, '0');
    if (s.shown >= 1 && !s.intro?.isActive()) finish();
  };

  useAssetProgress(content.hero.video, progress => {
    const s = state.current;
    s.target = Math.max(s.target, progress);
    gsap.to(s, { shown: s.target, duration: repeat.current ? 0.4 : 1.1, ease: 'power2.out', overwrite: true, onUpdate: tick, onComplete: tick });
  });

  useGSAP(
    () => {
      scroller.stop();
      const q = gsap.utils.selector(ref);
      const intro = gsap
        .timeline({ onComplete: tick })
        .fromTo(q('.splash__line'), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'power3.inOut' })
        .from(q('.splash__word .st'), { yPercent: 110, duration: 1.2, stagger: 0.05, ease: 'power4.out' }, 0.5)
        .from(q('.splash__sub'), { opacity: 0, letterSpacing: '0.6em', duration: 1.2, ease: 'power3.out' }, 0.8)
        .from(q('.splash__count, .splash__skip'), { opacity: 0, duration: 0.6 }, 0.6);
      if (repeat.current) intro.timeScale(2.4);
      state.current.intro = intro;
    },
    { scope: ref }
  );

  const words = t(content.brand).split(' ');

  return (
    <div ref={ref} className="splash" role="presentation">
      <div className="splash__mark">
        <p className="splash__word" aria-label={t(content.brand)}>
          {words.map((word, i) => (
            <span className="splash__clip" key={i} aria-hidden="true">
              <span className="st">{word}</span>
            </span>
          ))}
        </p>
        <p className="splash__sub">{t(content.brandFull)}</p>
      </div>
      <span className="splash__line" />
      <p className="splash__count" aria-hidden="true">
        <span>00</span>
      </p>
      <button className="splash__skip" onClick={() => { state.current.shown = 1; state.current.intro?.progress(1); finish(); }}>
        {t(content.ui.skip)}
      </button>
    </div>
  );
}
