const petal = (ri, ro, w) => {
  const a = ri + (ro - ri) * 0.35;
  const b = ro - (ro - ri) * 0.12;
  return `M0 ${-ri} C ${w} ${-a} ${w * 0.55} ${-b} 0 ${-ro} C ${-w * 0.55} ${-b} ${-w} ${-a} 0 ${-ri} Z`;
};

const vein = (ri, ro) => `M0 ${-ri - 6} L0 ${-(ro - (ro - ri) * 0.22)}`;

export const LOTUS_LAYERS = [
  { count: 1, circles: [36, 42] },
  { count: 8, d: petal(44, 128, 36), offset: 0 },
  { count: 8, d: vein(44, 128), offset: 0 },
  { count: 16, d: petal(112, 196, 26), offset: 11.25 },
  { count: 1, circles: [204] },
  { count: 48, dot: 212 },
  { count: 32, d: petal(220, 256, 11), offset: 0 },
  { count: 1, circles: [262, 268] },
  { count: 72, d: 'M0 -274 L0 -284', offset: 0 }
];
