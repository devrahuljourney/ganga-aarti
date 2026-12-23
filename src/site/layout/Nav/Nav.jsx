import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';
import NoticeBar from './NoticeBar';
import LangToggle from './LangToggle';
import MobileMenu from './MobileMenu';
import Wordmark from './Wordmark';
import './Nav.css';

export default function Nav() {
  const { content, t, ready } = useSite();
  const { pathname } = useLocation();
  const ref = useRef(null);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const handler = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      setHidden(previous => (y > 320 && y > last + 2 ? true : y < last - 2 ? false : previous));
      last = y;
    };
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useGSAP(
    () => {
      if (!ready) return;
      gsap.from(ref.current.querySelectorAll('.nav__in'), { yPercent: -120, opacity: 0, duration: 1.2, ease: 'power3.out', stagger: 0.06, delay: 0.5 });
    },
    { scope: ref, dependencies: [ready] }
  );

  return (
    <header ref={ref} className={`nav ${solid ? 'is-solid' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`} style={{ visibility: ready ? 'visible' : 'hidden' }}>
      {content.notice.show && <NoticeBar text={t(content.notice.text)} />}
      <div className="nav__bar">
        <TransitionLink to="/" className="nav__brand nav__in" aria-label={t(content.brandFull)}>
          <Wordmark />
        </TransitionLink>
        <nav className="nav__links" aria-label="Primary">
          {content.ui.nav.map(item => (
            <TransitionLink key={item.to} to={item.to} className={`nav__link nav__in ${pathname.startsWith(item.to) ? 'is-active' : ''}`}>
              {t(item.label)}
            </TransitionLink>
          ))}
        </nav>
        <div className="nav__end">
          <LangToggle className="nav__in" />
          <TransitionLink to="/contact" className="btn btn--primary nav__cta nav__in">
            {t(content.ui.book)}
          </TransitionLink>
          <button className="nav__burger nav__in" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-label={t(open ? content.ui.close : content.ui.menu)}>
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
      <MobileMenu open={open} />
    </header>
  );
}
