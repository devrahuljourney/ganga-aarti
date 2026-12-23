import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { scroller } from '../../../lib/scroller';
import { useSite } from '../../../context/SiteProvider';
import { useAssetProgress } from './useAssetProgress';
import { createRangoli } from '../../art/rangoli';
import './Splash.css';

export default function Splash({ onReveal, onDone }) {
  const { t, content } = useSite();
  const ref = useRef(null);
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const rangoli = useRef(null);
  const state = useRef({ target: 0, drawn: 0, clock: 0, finished: false, skipped: false });
  const repeat = useRef(Boolean(sessionStorage.getItem('kj-splash')));

  const finish = () => {
    const s = state.current;
    const r = rangoli.current;
    if (s.finished || !r) return;
    s.finished = true;
    s.drawn = r.state.drawn = 1;
    const q = gsap.utils.selector(ref);
    const tl = gsap
      .timeline({
        onComplete: () => {
          sessionStorage.setItem('kj-splash', '1');
          scroller.start();
          onDone();
        }
      })
      .to(q('.splash__count, .splash__skip'), { opacity: 0, duration: 0.4 }, 0)
      // the diya lights, then light runs out along every line that was drawn
      .to(r.state, { flame: 1, duration: 0.7, ease: 'back.out(2)' }, 0)
      .to(r.state, { wave: 1, duration: 1.2, ease: 'power2.inOut' }, 0.3)
      .to(r.state, { bloom: 1, duration: 1.1, ease: 'power2.out' }, 0.35)
      .to(q('.splash__word .st'), { yPercent: 0, duration: 1.1, stagger: 0.08, ease: 'power4.out' }, 0.55)
      .to(q('.splash__sub'), { opacity: 1, letterSpacing: '0.42em', duration: 1.1, ease: 'power3.out' }, 0.8)
      // then fall through the centre of the mandala into the site
      .to(q('.splash__mark'), { yPercent: 30, opacity: 0, duration: 0.6, ease: 'power2.in' }, 2.3)
      .to(r.state, { zoom: 9, flame: 1.6, duration: 1.4, ease: 'power3.in' }, 2.3)
      .call(onReveal, null, 2.95)
      .to(ref.current, { opacity: 0, duration: 0.75, ease: 'power1.inOut' }, 2.95);
    if (repeat.current) tl.timeScale(1.7);
    else if (s.skipped) tl.timeScale(1.4);
  };

  useAssetProgress(content.hero.video, progress => {
    state.current.target = Math.max(state.current.target, progress);
  });

  useGSAP(
    () => {
      scroller.stop();
      const q = gsap.utils.selector(ref);
      const r = createRangoli(canvasRef.current, stageRef.current);
      rangoli.current = r;
      r.resize();
      window.addEventListener('resize', r.resize);

      gsap.set(q('.splash__word .st'), { yPercent: 110 });
      gsap.set(q('.splash__sub'), { opacity: 0, letterSpacing: '0.7em' });
      gsap.from(q('.splash__count, .splash__skip'), { opacity: 0, duration: 0.6, delay: 0.3 });
      gsap.to(r.state, { flame: 0.22, duration: 1.2, ease: 'power2.out' });

      const minDuration = repeat.current ? 1.1 : 3.6;
      const counter = q('.splash__count span')[0];
      const loop = (time, deltaMs) => {
        const dt = Math.min(deltaMs / 1000, 0.05);
        const s = state.current;
        if (!s.finished) {
          s.clock += dt;
          // the pen never outruns real loading, and never rushes on a fast connection
          const limit = Math.min(s.target, s.clock / minDuration);
          s.drawn += (limit - s.drawn) * (1 - Math.exp(-dt * 5));
          if (limit - s.drawn < 0.002) s.drawn = limit;
          r.state.drawn = s.drawn;
          counter.textContent = String(Math.round(s.drawn * 100)).padStart(2, '0');
          if (s.drawn >= 1) finish();
        }
        r.render(dt, time);
      };
      gsap.ticker.add(loop);

      return () => {
        gsap.ticker.remove(loop);
        window.removeEventListener('resize', r.resize);
      };
    },
    { scope: ref }
  );

  const skip = () => {
    state.current.skipped = true;
    state.current.target = 1;
    finish();
  };

  const words = t(content.brand).split(' ');

  return (
    <div ref={ref} className="splash" role="presentation">
      <canvas ref={canvasRef} className="splash__canvas" aria-hidden="true" />
      <div ref={stageRef} className="splash__stage" />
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
      <p className="splash__count" aria-hidden="true">
        <span>00</span>
      </p>
      <button className="splash__skip" onClick={skip}>
        {t(content.ui.skip)}
      </button>
    </div>
  );
}
