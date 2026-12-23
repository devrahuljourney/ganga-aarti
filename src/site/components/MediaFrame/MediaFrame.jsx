import { useEffect, useRef } from 'react';
import { useInView } from '../../../hooks/useInView';

export const isVideo = src => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(src || '');

export default function MediaFrame({ src, poster, alt = '', className = '', eager = false, active = true }) {
  const [ref, inView] = useInView({ rootMargin: '150px 0px' });
  const video = useRef(null);

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (inView && active) node.play().catch(() => {});
    else node.pause();
  }, [inView, active, src]);

  return (
    <div ref={ref} className={`media ${className}`}>
      {isVideo(src) ? (
        <video ref={video} src={src} poster={poster || undefined} muted loop playsInline preload={eager ? 'auto' : 'metadata'} aria-label={alt || undefined} />
      ) : (
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      )}
    </div>
  );
}
