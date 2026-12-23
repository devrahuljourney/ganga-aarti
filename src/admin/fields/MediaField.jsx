import { useState } from 'react';
import MediaPicker from '../components/MediaPicker';
import MediaThumb from '../components/MediaThumb';

export default function MediaField({ label, value, onChange, accept }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="a-field">
      <span>{label}</span>
      <div className="a-media-field">
        <MediaThumb src={value} />
        <div className="a-media-field__body">
          <input value={value || ''} onChange={event => onChange(event.target.value)} placeholder="Choose from library or paste a link" />
          <div className="a-media-field__actions">
            <button type="button" className="a-btn" onClick={() => setOpen(true)}>
              Choose
            </button>
            {value && (
              <button type="button" className="a-btn a-btn--ghost" onClick={() => onChange('')}>
                Remove
              </button>
            )}
          </div>
        </div>
      </div>
      {open && (
        <MediaPicker
          accept={accept}
          onClose={() => setOpen(false)}
          onPick={url => {
            onChange(url);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}
