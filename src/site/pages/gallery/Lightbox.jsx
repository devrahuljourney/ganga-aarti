import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { gsap, useGSAP } from '../../../lib/gsap';
import { scroller } from '../../../lib/scroller';
import { useSite } from '../../../context/SiteProvider';
import { isVideo } from '../../components/MediaFrame/MediaFrame';
import Icon from '../../components/Icon/Icon';

export default function Lightbox({ items, index, onChange, onClose }) {
  const { content, t } = useSite();
  const ref = useRef(null);
  const item = items[index];
  const step = delta => onChange((index + delta + items.length) % items.length);

  useEffect(() => {
    scroller.stop();
    const onKey = event => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      scroller.start();
    };
  });

  useGSAP(() => gsap.from(ref.current, { opacity: 0, duration: 0.5 }), { scope: ref });
  useGSAP(() => gsap.from(ref.current.querySelector('.lbox__media'), { opacity: 0, scale: 0.97, duration: 0.7, ease: 'power3.out' }), { scope: ref, dependencies: [index] });

  if (!item) return null;

  return createPortal(
    <div ref={ref} className="lbox" role="dialog" aria-modal="true" aria-label={t(item.caption)} onClick={event => event.target === ref.current && onClose()}>
      <button className="lbox__close" onClick={onClose} aria-label={t(content.ui.close)}>
        <Icon name="close" size={22} />
      </button>
      <div className="lbox__media">
        {isVideo(item.src) ? <video key={item.src} src={item.src} poster={item.poster || undefined} controls autoPlay playsInline /> : <img key={item.src} src={item.src} alt={t(item.caption)} />}
      </div>
      <div className="lbox__bar">
        <button onClick={() => step(-1)} aria-label="Previous">
          <Icon name="arrowLeft" size={20} />
        </button>
        <p>
          <span>
            {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          {t(item.caption)}
        </p>
        <button onClick={() => step(1)} aria-label="Next">
          <Icon name="arrow" size={20} />
        </button>
      </div>
    </div>,
    document.body
  );
}
