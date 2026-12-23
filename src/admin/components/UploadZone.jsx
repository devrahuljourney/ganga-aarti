import { useRef, useState } from 'react';

export default function UploadZone({ onFiles, progress, accept = 'image/*,video/*' }) {
  const input = useRef(null);
  const [over, setOver] = useState(false);
  const busy = progress !== null && progress !== undefined;

  const drop = event => {
    event.preventDefault();
    setOver(false);
    onFiles(event.dataTransfer.files);
  };

  return (
    <div
      className={`a-upload ${over ? 'is-over' : ''}`}
      onDragOver={event => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={drop}
      onClick={() => !busy && input.current.click()}
      role="button"
      tabIndex={0}
    >
      <input ref={input} type="file" accept={accept} multiple hidden onChange={event => onFiles(event.target.files)} />
      {busy ? (
        <div className="a-upload__progress">
          <span style={{ width: `${Math.round(progress * 100)}%` }} />
          <p>Uploading {Math.round(progress * 100)}%</p>
        </div>
      ) : (
        <>
          <strong>Drop photos or videos here</strong>
          <p>or click to choose from your phone or computer. JPG, PNG, WEBP, MP4 or MOV.</p>
        </>
      )}
    </div>
  );
}
