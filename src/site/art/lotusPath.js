// Each curve is a cubic bezier [x0, y0, c1x, c1y, c2x, c2y, x1, y1].
const petal = (ri, ro, w) => {
  const a = ri + (ro - ri) * 0.35;
  const b = ro - (ro - ri) * 0.12;
  return [
    [0, -ri, w, -a, w * 0.55, -b, 0, -ro],
    [0, -ro, -w * 0.55, -b, -w, -a, 0, -ri]
  ];
};

const line = (r0, r1) => [[0, -r0, 0, -r0, 0, -r1, 0, -r1]];

const vein = (ri, ro) => line(ri + 6, ro - (ro - ri) * 0.22);

const toD = (curves, closed) =>
  `M${curves[0][0]} ${curves[0][1]} ` + curves.map(c => `C ${c[2]} ${c[3]} ${c[4]} ${c[5]} ${c[6]} ${c[7]}`).join(' ') + (closed ? ' Z' : '');

const shape = (count, curves, offset = 0, closed = true) => ({ count, offset, curves, d: toD(curves, closed) });

export const LOTUS_LAYERS = [
  { count: 1, circles: [36, 42] },
  shape(8, petal(44, 128, 36)),
  shape(8, vein(44, 128), 0, false),
  shape(16, petal(112, 196, 26), 11.25),
  { count: 1, circles: [204] },
  { count: 48, dot: 212 },
  shape(32, petal(220, 256, 11)),
  { count: 1, circles: [262, 268] },
  shape(72, line(274, 284), 0, false)
];
