import MediaThumb from './MediaThumb';

const size = bytes => (bytes > 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.round(bytes / 1e3)} KB`);

export default function MediaCard({ item, onPick, onDelete, onCopy }) {
  return (
    <div className="a-media-card">
      <MediaThumb src={item.url} />
      <div className="a-media-card__meta">
        <span title={item.name}>{item.name.replace(/^[a-z0-9]+-[a-f0-9]{6}-/, '')}</span>
        <small>{size(item.size)}</small>
      </div>
      <div className="a-media-card__actions">
        {onPick && (
          <button className="a-btn a-btn--primary" onClick={() => onPick(item.url)}>
            Use this
          </button>
        )}
        {onCopy && (
          <button className="a-btn" onClick={() => onCopy(item.url)}>
            Copy link
          </button>
        )}
        {onDelete && (
          <button className="a-btn a-btn--danger" onClick={() => onDelete(item)}>
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
