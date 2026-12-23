const TRAIL = 16;

export const pointer = {
  x: 0.5,
  y: 0.5,
  active: false,
  trail: Array.from({ length: TRAIL }, () => ({ x: 0, y: 0, life: 0 })),
  head: 0
};

let lastX = -1;
let lastY = -1;

function track(clientX, clientY) {
  const x = clientX / window.innerWidth;
  const y = 1 - clientY / window.innerHeight;
  pointer.x = x;
  pointer.y = y;
  pointer.active = true;
  if (Math.hypot(x - lastX, y - lastY) < 0.018) return;
  lastX = x;
  lastY = y;
  pointer.head = (pointer.head + 1) % TRAIL;
  Object.assign(pointer.trail[pointer.head], { x, y, life: 1 });
}

if (typeof window !== 'undefined') {
  window.addEventListener('pointermove', event => track(event.clientX, event.clientY), { passive: true });
  window.addEventListener('touchmove', event => track(event.touches[0].clientX, event.touches[0].clientY), { passive: true });
}

export function decayTrail(dt) {
  pointer.trail.forEach(point => {
    point.life = Math.max(0, point.life - dt / 1800);
  });
}
