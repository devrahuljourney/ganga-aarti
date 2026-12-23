import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { scroller } from '../../../lib/scroller';
import { useSite } from '../../../context/SiteProvider';
import Diya from '../../components/Diya/Diya';
import SplitWords from '../../components/SplitWords/SplitWords';
import './Intro.css';

export default function Intro({ onReveal, onDone }) {
  const { t, content, chime } = useSite();
  const ref = useRef(null);
  const timeline = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      scroller.stop();
      window.scrollTo(0, 0);
      gsap.set(ref.current, { '--hole': '-20vmax' });
      gsap.set(q('.diya-flame'), { scale: 0, opacity: 0 });
      gsap.set(q('.intro__light'), { scale: 0.2, opacity: 0 });

      const tl = gsap.timeline({
        delay: 0.3,
        onComplete: () => {
          sessionStorage.setItem('kj-intro', '1');
          scroller.start();
          onDone();
        }
      });

      tl.from(q('.intro__diya'), { y: 60, opacity: 0, duration: 1.4, ease: 'expo.out' })
        .from(q('.intro__hint'), { opacity: 0, y: 12, duration: 0.8 }, '<0.4')
        .to(q('.intro__spark'), { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.in' }, '+=0.15')
        .to(q('.diya-flame'), { scale: 1, opacity: 1, duration: 1.2, ease: 'elastic.out(1, 0.45)', onStart: () => chime(660) }, '>-0.05')
        .to(q('.intro__spark'), { opacity: 0, scale: 4, duration: 0.6, ease: 'power2.out' }, '<')
        .to(q('.intro__light'), { opacity: 1, scale: 1, duration: 1.8, ease: 'power2.out' }, '<')
        .to(q('.intro__hint'), { opacity: 0, y: -10, duration: 0.4 }, '<')
        .from(q('.intro__brand .sw-inner'), { yPercent: 120, opacity: 0, filter: 'blur(14px)', stagger: 0.14, duration: 1.4, ease: 'expo.out' }, '<0.25')
        .from(q('.intro__line'), { opacity: 0, letterSpacing: '0.6em', duration: 1.4, ease: 'expo.out' }, '<0.4')
        .addLabel('reveal', '+=0.35')
        .call(onReveal, null, 'reveal')
        .to(ref.current, { '--hole': '170vmax', duration: 2, ease: 'power3.inOut' }, 'reveal')
        .to(q('.intro__stage'), { scale: 1.3, opacity: 0, filter: 'blur(10px)', duration: 1.3, ease: 'power2.in' }, 'reveal');

      if (sessionStorage.getItem('kj-intro')) tl.timeScale(2);
      timeline.current = tl;
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="intro" role="presentation">
      <div className="intro__stage">
        <div className="intro__light" />
        <div className="intro__brand-wrap">
          <SplitWords as="p" className="intro__brand gold-text" text={t(content.brand)} reveal="none" />
          <p className="intro__line">{t(content.hero.eyebrow)}</p>
        </div>
        <div className="intro__diya">
          <span className="intro__spark" />
          <Diya />
        </div>
        <p className="intro__hint">{t(content.ui.light)}</p>
      </div>
      <button className="intro__skip" onClick={() => timeline.current?.timeScale(7)}>
        {t(content.ui.skip)}
      </button>
    </div>
  );
}
