const BASE = 150;

const SPEC = [
  ['flat', 30, 14], ['steps', 110, 6, 14, 44], ['flat', 46, 44], ['shikhara', 48, 112, 56], ['flat', 34, 56], ['dome', 44, 84, 56],
  ['flat', 64, 62], ['chhatri', 28, 86, 62], ['flat', 80, 50], ['steps', 70, 4, 50, 30], ['flat', 44, 30], ['shikhara', 66, 140, 68],
  ['flat', 26, 68], ['shikhara', 38, 104, 68], ['flat', 70, 60], ['dome', 58, 98, 60], ['flat', 44, 54], ['steps', 96, 6, 54, 22],
  ['flat', 60, 38], ['chhatri', 26, 62, 38], ['flat', 52, 40], ['shikhara', 42, 98, 50], ['flat', 70, 46], ['steps', 90, 5, 46, 18],
  ['flat', 40, 18], ['dome', 40, 58, 34], ['flat', 110, 26]
];

function finial(x, y) {
  return ` L ${x} ${y - 8} M ${x} ${y - 8} m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0 M ${x} ${y}`;
}

export function buildSkyline(width = 1440) {
  const total = SPEC.reduce((sum, item) => sum + item[1], 0);
  const k = width / total;
  let x = 0;
  let d = `M 0 ${BASE}`;
  for (const [type, rawW, a, b, c] of SPEC) {
    const w = rawW * k;
    if (type === 'flat') {
      d += ` L ${x} ${BASE - a} L ${x + w} ${BASE - a}`;
    } else if (type === 'steps') {
      const n = a;
      const from = b;
      const to = c;
      for (let i = 0; i < n; i++) {
        const h = from + ((to - from) * (i + 1)) / n;
        const sx = x + (w * i) / n;
        d += ` L ${sx} ${BASE - (from + ((to - from) * i) / n)} L ${sx} ${BASE - h} L ${sx + w / n} ${BASE - h}`;
      }
    } else if (type === 'shikhara') {
      const top = BASE - a;
      const foot = BASE - b;
      const mid = x + w / 2;
      d += ` L ${x} ${foot} C ${x + w * 0.04} ${foot - (a - b) * 0.55} ${mid - w * 0.24} ${top + 6} ${mid - 3} ${top + 3}`;
      d += ` Q ${mid} ${top - 3} ${mid + 3} ${top + 3}`;
      d += finial(mid, top);
      d += ` M ${mid + 3} ${top + 3} C ${mid + w * 0.24} ${top + 6} ${x + w * 0.96} ${foot - (a - b) * 0.55} ${x + w} ${foot}`;
    } else if (type === 'dome') {
      const top = BASE - a;
      const foot = BASE - b;
      const mid = x + w / 2;
      d += ` L ${x} ${foot} C ${x} ${top + (foot - top) * 0.1} ${mid - w * 0.32} ${top} ${mid} ${top}`;
      d += finial(mid, top);
      d += ` C ${mid + w * 0.32} ${top} ${x + w} ${top + (foot - top) * 0.1} ${x + w} ${foot}`;
    } else if (type === 'chhatri') {
      const top = BASE - a;
      const foot = BASE - b;
      const mid = x + w / 2;
      const eave = top + (foot - top) * 0.45;
      d += ` L ${x} ${foot} L ${x + 3} ${eave + 6} L ${x - 2} ${eave} C ${x + w * 0.1} ${top} ${x + w * 0.9} ${top} ${x + w + 2} ${eave}`;
      d += ` M ${mid} ${top + (eave - top) * 0.25}` + finial(mid, top + (eave - top) * 0.25);
      d += ` M ${x + w + 2} ${eave} L ${x + w - 3} ${eave + 6} L ${x + w} ${foot}`;
    }
    x += w;
  }
  d += ` L ${width} ${BASE}`;
  return d;
}
