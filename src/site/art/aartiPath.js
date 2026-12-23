export const AARTI_GROUPS = [
  { cx: 200, cy: 476, rx: 30, ry: 30, loops: 4 },
  { cx: 200, cy: 336, rx: 24, ry: 24, loops: 2 },
  { cx: 200, cy: 196, rx: 22, ry: 22, loops: 1 },
  { cx: 200, cy: 306, rx: 136, ry: 232, loops: 7 }
];

const STEPS = 90;

export function buildAartiPath() {
  const points = [];
  const marks = [];
  AARTI_GROUPS.forEach(group => {
    marks.push(points.length);
    for (let loop = 0; loop < group.loops; loop++) {
      const grow = loop * 3.2;
      for (let s = 0; s <= STEPS; s++) {
        if (loop > 0 && s === 0) continue;
        const angle = -Math.PI / 2 + (s / STEPS) * Math.PI * 2;
        points.push([group.cx + Math.cos(angle) * (group.rx + grow), group.cy + Math.sin(angle) * (group.ry + grow)]);
      }
    }
  });
  marks.push(points.length);

  const lengths = [0];
  for (let i = 1; i < points.length; i++) {
    lengths.push(lengths[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  }
  const total = lengths[lengths.length - 1];
  const bounds = marks.map(index => lengths[Math.min(index, lengths.length - 1)] / total);
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  return { d, bounds };
}
