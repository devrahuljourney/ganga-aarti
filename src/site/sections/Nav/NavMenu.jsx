import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import Icon from '../../components/Icon/Icon';
import NavActions from './NavActions';

export default function NavMenu({ open, onClose, onGo }) {
  const { t, content } = useSite();
  const ref = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      if (open) {
        gsap.set(ref.current, { visibility: 'visible' });
        gsap.fromTo(ref.current, { clipPath: 'circle(0% at 92% 4%)' }, { clipPath: 'circle(150% at 92% 4%)', duration: 1.1, ease: 'expo.inOut' });
        gsap.fromTo(q('.nav-menu__link'), { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.07, duration: 1, delay: 0.35, ease: 'expo.out' });
      } else {
        gsap.to(ref.current, { clipPath: 'circle(0% at 92% 4%)', duration: 0.7, ease: 'expo.inOut', onComplete: () => gsap.set(ref.current, { visibility: 'hidden' }) });
      }
    },
    { scope: ref, dependencies: [open] }
  );

  return (
    <div ref={ref} className="nav-menu" aria-hidden={!open}>
      <button className="nav-menu__close" onClick={onClose} aria-label={t(content.ui.close)}>
        <Icon name="close" size={26} />
      </button>
      <nav className="nav-menu__links">
        {[...content.ui.nav, { href: '#enquiry', label: content.ui.plan }].map((item, i) => (
          <a key={item.href} className="nav-menu__link" href={item.href} onClick={onGo(item.href)} tabIndex={open ? 0 : -1}>
            <small>0{i + 1}</small>
            <span>{t(item.label)}</span>
          </a>
        ))}
      </nav>
      <NavActions />
    </div>
  );
}
