let context;

const PARTIALS = [
  [1, 0.3, 5],
  [2.01, 0.16, 3.6],
  [2.98, 0.11, 2.6],
  [4.17, 0.07, 1.7],
  [5.43, 0.04, 1.1]
];

export function ringBell(pitch = 523) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  context = context || new AudioCtx();
  context.resume();
  const now = context.currentTime;
  PARTIALS.forEach(([ratio, volume, decay]) => {
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.frequency.value = pitch * ratio;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume * 0.35, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    osc.connect(gain).connect(context.destination);
    osc.start(now);
    osc.stop(now + decay);
  });
}
