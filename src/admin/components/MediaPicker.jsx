import { useEffect } from 'react';
import { useMediaLibrary } from '../hooks/useMediaLibrary';
import { useToast } from '../hooks/useToast';
import UploadZone from './UploadZone';
import MediaCard from './MediaCard';

const ACCEPT = { image: 'image/*', video: 'video/*', any: 'image/*,video/*' };

export default function MediaPicker({ accept = 'image', onPick, onClose }) {
  const { items, progress, upload } = useMediaLibrary();
  const toast = useToast();
  const filtered = items.filter(item => accept === 'any' || item.type === accept);

  useEffect(() => {
    const key = event => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);

  const add = async files => {
    try {
      const added = await upload(files);
      if (added.length === 1) onPick(added[0].url);
    } catch {
      toast('Upload failed. The file may be too large.', 'error');
    }
  };

  return (
    <div className="a-modal" onClick={onClose}>
      <div className="a-modal__panel" onClick={event => event.stopPropagation()} role="dialog" aria-modal="true" aria-label="Choose media">
        <div className="a-modal__head">
          <h2>Choose {accept === 'any' ? 'a photo or video' : `a ${accept}`}</h2>
          <button className="a-btn a-btn--ghost" onClick={onClose}>
            Close
          </button>
        </div>
        <UploadZone onFiles={add} progress={progress} accept={ACCEPT[accept]} />
        <div className="a-media-grid">
          {filtered.map(item => (
            <MediaCard key={item.name} item={item} onPick={onPick} />
          ))}
        </div>
        {!filtered.length && <p className="a-muted">Nothing uploaded yet. Upload above to use it here.</p>}
      </div>
    </div>
  );
}
