import { useEffect, useRef } from 'react';
import { useInView } from '../../../hooks/useInView';

const isVideo = src => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(src || '');

export default function MediaFrame({ src, poster, alt = '', className = '', active = true, eager = false }) {
  const [wrapRef, inView] = useInView({ rootMargin: '120px 0px' });
  const videoRef = useRef(null);
  const video = isVideo(src);

  useEffect(() => {
    const node = videoRef.current;
    if (!node) return;
    if (inView && active) node.play().catch(() => {});
    else node.pause();
  }, [inView, active, src]);

  return (
    <div ref={wrapRef} className={`media-frame ${className}`}>
      {video ? (
        <video ref={videoRef} src={src} poster={poster || undefined} muted loop playsInline preload={eager ? 'auto' : 'metadata'} aria-label={alt || undefined} />
      ) : (
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      )}
    </div>
  );
}
