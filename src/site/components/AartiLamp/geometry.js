export const CENTER = 150;
export const CROWN_Y = 70;

export const TIERS = [0, 1, 2, 3].map(index => {
  const y = 150 + index * 68;
  const rx = 40 + index * 26;
  const ry = rx * 0.24;
  const count = 5 + index * 2;
  const flames = Array.from({ length: count }, (_, i) => {
    const angle = Math.PI * (0.06 + (0.88 * i) / (count - 1));
    return { x: CENTER + rx * Math.cos(angle), y: y + ry * Math.sin(angle) - 2, depth: Math.sin(angle) };
  });
  const back = Array.from({ length: count - 2 }, (_, i) => {
    const angle = Math.PI + Math.PI * (0.12 + (0.76 * i) / (count - 3));
    return { x: CENTER + rx * Math.cos(angle), y: y + ry * Math.sin(angle) - 2, depth: 0.4 };
  });
  return { index, y, rx, ry, flames: [...back, ...flames] };
});
