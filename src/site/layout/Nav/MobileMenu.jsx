import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { scroller } from '../../../lib/scroller';
import { useSite } from '../../../context/SiteProvider';
import { telLink, whatsappLink } from '../../../lib/whatsapp';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';

export default function MobileMenu({ open }) {
  const { content, t } = useSite();
  const ref = useRef(null);
  const first = useRef(true);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      if (first.current) {
        first.current = false;
        gsap.set(ref.current, { clipPath: 'inset(0% 0% 100% 0%)', visibility: 'hidden' });
        return;
      }
      if (open) {
        scroller.stop();
        gsap
          .timeline()
          .set(ref.current, { visibility: 'visible' })
          .to(ref.current, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power4.inOut' })
          .fromTo(q('.mmenu__link span'), { yPercent: 110 }, { yPercent: 0, duration: 1, ease: 'power4.out', stagger: 0.06 }, 0.4)
          .fromTo(q('.mmenu__foot'), { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.7);
      } else {
        scroller.start();
        gsap.timeline().to(ref.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.7, ease: 'power4.inOut' }).set(ref.current, { visibility: 'hidden' });
      }
    },
    { scope: ref, dependencies: [open] }
  );

  const links = [{ to: '/', label: content.ui.home }, ...content.ui.nav];

  return (
    <div ref={ref} className="mmenu theme-dark" aria-hidden={!open}>
      <nav className="mmenu__links">
        {links.map((item, i) => (
          <TransitionLink key={item.to} to={item.to} className="mmenu__link" tabIndex={open ? 0 : -1}>
            <em>{String(i + 1).padStart(2, '0')}</em>
            <span>{t(item.label)}</span>
          </TransitionLink>
        ))}
      </nav>
      <div className="mmenu__foot">
        <a className="btn btn--primary btn--block" href={telLink(content.contact.phone)} tabIndex={open ? 0 : -1}>
          <Icon name="phone" />
          {content.contact.phone}
        </a>
        <a className="btn btn--ghost btn--block" href={whatsappLink(content.contact)} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
          <Icon name="whatsapp" />
          {t(content.ui.whatsapp)}
        </a>
      </div>
    </div>
  );
}
