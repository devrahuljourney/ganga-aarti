const COLORS = [
  ['#ffc23a', '#e2780e'],
  ['#ff9a1f', '#b84a08'],
  ['#ff4f93', '#9c0f4d'],
  ['#ffd76a', '#d98a12'],
  ['#e0217a', '#6f0a2c']
];

function makePetal(width, height, fromCenter) {
  const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
  const speed = 9 + Math.random() * 16;
  return {
    x: fromCenter ? width / 2 + (Math.random() - 0.5) * 80 : Math.random() * width,
    y: fromCenter ? height * 0.62 : -40 - Math.random() * height * 0.6,
    vx: fromCenter ? Math.cos(angle) * speed : (Math.random() - 0.5) * 2,
    vy: fromCenter ? Math.sin(angle) * speed : 1 + Math.random() * 2,
    size: 7 + Math.random() * 9,
    spin: Math.random() * Math.PI * 2,
    spinSpeed: (Math.random() - 0.5) * 0.2,
    flip: Math.random() * Math.PI * 2,
    sway: Math.random() * Math.PI * 2,
    color: COLORS[Math.floor(Math.random() * COLORS.length)]
  };
}

function drawPetal(ctx, petal) {
  const s = petal.size;
  ctx.save();
  ctx.translate(petal.x, petal.y);
  ctx.rotate(petal.spin);
  ctx.scale(0.25 + Math.abs(Math.cos(petal.flip)) * 0.75, 1);
  const gradient = ctx.createLinearGradient(0, -s, 0, s);
  gradient.addColorStop(0, petal.color[0]);
  gradient.addColorStop(1, petal.color[1]);
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(0, s);
  ctx.bezierCurveTo(-s * 1.05, s * 0.3, -s * 0.8, -s, -s * 0.12, -s * 0.86);
  ctx.quadraticCurveTo(0, -s * 0.7, s * 0.16, -s * 0.92);
  ctx.bezierCurveTo(s * 0.9, -s, s * 1.05, s * 0.3, 0, s);
  ctx.fill();
  ctx.restore();
}

export function burstPetals({ count = 260, duration = 6500 } = {}) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.createElement('canvas');
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.className = 'petal-burst';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio, ratio);
  const petals = Array.from({ length: count }, (_, i) => makePetal(width, height, i % 2 === 0));
  const start = performance.now();
  let last = start;

  function frame(now) {
    const dt = Math.min(2, (now - last) / 16.67);
    last = now;
    const elapsed = now - start;
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = Math.min(1, (duration - elapsed) / 900);
    petals.forEach(petal => {
      petal.vy = Math.min(petal.vy + 0.32 * dt, 2.4 + petal.size * 0.06);
      petal.vx *= 0.97;
      petal.sway += 0.05 * dt;
      petal.x += (petal.vx + Math.sin(petal.sway) * 1.2) * dt;
      petal.y += petal.vy * dt;
      petal.spin += petal.spinSpeed * dt;
      petal.flip += 0.08 * dt;
      drawPetal(ctx, petal);
    });
    if (elapsed < duration) requestAnimationFrame(frame);
    else canvas.remove();
  }

  requestAnimationFrame(frame);
}
