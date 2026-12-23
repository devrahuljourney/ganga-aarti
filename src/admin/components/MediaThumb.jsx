const isVideo = src => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(src || '');

export default function MediaThumb({ src, className = '' }) {
  if (!src) return <div className={`a-thumb a-thumb--empty ${className}`}>No file</div>;
  return (
    <div className={`a-thumb ${className}`}>
      {isVideo(src) ? <video src={src} muted playsInline preload="metadata" onMouseEnter={e => e.target.play()} onMouseLeave={e => e.target.pause()} /> : <img src={src} alt="" loading="lazy" />}
      {isVideo(src) && <span className="a-thumb__tag">Video</span>}
    </div>
  );
}
