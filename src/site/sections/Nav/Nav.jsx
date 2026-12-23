import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../../lib/gsap';
import { scroller } from '../../../lib/scroller';
import { useSite } from '../../../context/SiteProvider';
import Magnetic from '../../components/Magnetic/Magnetic';
import NavActions from './NavActions';
import NavMenu from './NavMenu';
import './Nav.css';

export default function Nav() {
  const { t, content, ready } = useSite();
  const ref = useRef(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      if (!ready) return;
      gsap.from(ref.current.children, { yPercent: -140, opacity: 0, duration: 1.4, stagger: 0.08, ease: 'expo.out', delay: 0.6 });
      ScrollTrigger.create({
        start: 120,
        end: 'max',
        onUpdate: self => {
          ref.current.classList.toggle('is-solid', self.scroll() > 120);
          ref.current.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > 600);
        },
        onLeaveBack: () => ref.current.classList.remove('is-solid', 'is-hidden')
      });
    },
    { scope: ref, dependencies: [ready] }
  );

  const go = href => event => {
    event.preventDefault();
    setOpen(false);
    scroller.to(href);
  };

  return (
    <>
      <header ref={ref} className="nav">
        <a className="nav__logo" href="#top" onClick={go('#top')}>
          <span className="nav__flame" aria-hidden="true" />
          <span className="deva">{t(content.brand)}</span>
        </a>
        <nav className="nav__links" aria-label="Main">
          {content.ui.nav.map(item => (
            <a key={item.href} href={item.href} onClick={go(item.href)}>
              <span data-text={t(item.label)}>{t(item.label)}</span>
            </a>
          ))}
        </nav>
        <div className="nav__end">
          <NavActions />
          <Magnetic>
            <a className="btn btn--fire nav__cta" href="#enquiry" onClick={go('#enquiry')}>
              {t(content.ui.plan)}
            </a>
          </Magnetic>
          <button className="nav__burger" onClick={() => setOpen(true)} aria-label={t(content.ui.menu)} aria-expanded={open}>
            <span />
            <span />
          </button>
        </div>
      </header>
      <NavMenu open={open} onClose={() => setOpen(false)} onGo={go} />
    </>
  );
}
