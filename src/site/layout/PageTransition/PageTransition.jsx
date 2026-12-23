import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from '../../../lib/gsap';
import { pageTransition } from '../../../lib/transition';
import { scroller } from '../../../lib/scroller';
import { useSite } from '../../../context/SiteProvider';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import './PageTransition.css';

export default function PageTransition() {
  const { content, t } = useSite();
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const busy = useRef(false);

  useEffect(
    () =>
      pageTransition.subscribe(to => {
        if (reduced) {
          navigate(to);
          return;
        }
        if (busy.current) return;
        busy.current = true;
        const q = gsap.utils.selector(ref);
        scroller.stop();
        gsap
          .timeline({
            onComplete: () => {
              busy.current = false;
              scroller.start();
            }
          })
          .set(ref.current, { visibility: 'visible' })
          .fromTo(ref.current, { yPercent: 100 }, { yPercent: 0, duration: 0.85, ease: 'power4.inOut' })
          .fromTo(q('.pt__line'), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power3.inOut' }, 0.35)
          .fromTo(q('.pt__word'), { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: 'power4.out' }, 0.4)
          .call(() => navigate(to))
          .to(q('.pt__word'), { yPercent: -110, duration: 0.6, ease: 'power3.in' }, '+=0.15')
          .to(ref.current, { yPercent: -100, duration: 0.95, ease: 'power4.inOut' }, '-=0.3')
          .set(ref.current, { visibility: 'hidden' });
      }),
    [navigate, reduced]
  );

  return (
    <div ref={ref} className="pt" aria-hidden="true">
      <div className="pt__mark">
        <span className="pt__clip">
          <span className="pt__word">{t(content.brand)}</span>
        </span>
        <span className="pt__line" />
      </div>
    </div>
  );
}
