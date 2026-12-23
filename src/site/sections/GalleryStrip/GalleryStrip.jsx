import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import SectionHead from '../../components/SectionHead/SectionHead';
import TransitionLink from '../../components/TransitionLink/TransitionLink';
import MediaFrame from '../../components/MediaFrame/MediaFrame';
import Icon from '../../components/Icon/Icon';
import './GalleryStrip.css';

export default function GalleryStrip() {
  const { content, t } = useSite();
  const { gallery, ui } = content;
  const ref = useRef(null);
  const items = gallery.items.slice(0, 8);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const track = q('.gstrip__track')[0];
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: { trigger: q('.gstrip__pin')[0], start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 }
        });
        q('.gstrip__item').forEach(item => {
          gsap.fromTo(item.querySelector('.media'), { xPercent: -10 }, { xPercent: 10, ease: 'none', scrollTrigger: { trigger: item, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
        });
        gsap.fromTo(q('.gstrip__bar i'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: q('.gstrip__pin')[0], start: 'top top', end: () => `+=${distance()}`, scrub: true } });
      });
      gsap.from(q('.gstrip__item'), { y: 60, opacity: 0, duration: 1.2, stagger: 0.08, scrollTrigger: { trigger: track, start: 'top 85%', once: true } });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [items.length], revertOnUpdate: true }
  );

  return (
    <section ref={ref} className="gstrip theme-light">
      <div className="gstrip__head section section--tight">
        <div className="container">
          <SectionHead
            label={t(gallery.label)}
            title={t(gallery.title)}
            sub={t(gallery.sub)}
            aside={
              <TransitionLink to="/gallery" className="text-link">
                {t(ui.viewAll)}
                <Icon name="arrow" />
              </TransitionLink>
            }
          />
        </div>
      </div>
      <div className="gstrip__pin">
        <div className="gstrip__track">
          {items.map((item, i) => (
            <figure className={`gstrip__item gstrip__item--${i % 3}`} key={i}>
              <div className="gstrip__frame">
                <MediaFrame src={item.src} poster={item.poster} alt={t(item.caption)} />
              </div>
              <figcaption>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {t(item.caption)}
              </figcaption>
            </figure>
          ))}
          <TransitionLink to="/gallery" className="gstrip__more">
            <span className="display-3">{t(ui.viewAll)}</span>
            <Icon name="arrow" size={28} />
          </TransitionLink>
        </div>
        <div className="gstrip__bar">
          <i />
        </div>
      </div>
    </section>
  );
}
