import { useEffect, useRef } from 'react';

export function useAssetProgress(videoSrc, onProgress) {
  const callback = useRef(onProgress);
  callback.current = onProgress;

  useEffect(() => {
    let done = false;
    let fonts = 0;
    let media = 0;
    const report = () => !done && callback.current(Math.min(1, fonts * 0.25 + media * 0.75));
    const finish = () => {
      if (done) return;
      fonts = 1;
      media = 1;
      report();
      done = true;
    };

    document.fonts?.ready.then(() => {
      fonts = 1;
      report();
    });

    const video = document.createElement('video');
    video.muted = true;
    video.preload = 'auto';
    video.src = videoSrc;
    const update = () => {
      if (video.duration && video.buffered.length) {
        media = Math.max(media, Math.min(1, video.buffered.end(video.buffered.length - 1) / Math.min(video.duration, 6)));
        report();
      }
    };
    video.addEventListener('progress', update);
    video.addEventListener('loadeddata', update);
    video.addEventListener('canplaythrough', finish);
    video.addEventListener('error', finish);
    video.load();
    const cap = setTimeout(finish, 5000);

    return () => {
      done = true;
      clearTimeout(cap);
      video.removeAttribute('src');
      video.load();
    };
  }, [videoSrc]);
}
