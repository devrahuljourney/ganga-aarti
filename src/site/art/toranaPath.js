export function archPath(x0, y0, x1, y1, shoulder = 0.3) {
  const w = x1 - x0;
  const h = y1 - y0;
  const cx = x0 + w / 2;
  const ys = y0 + h * shoulder;
  const f = n => +n.toFixed(4);
  return [
    `M${f(x0)} ${f(y1)}`,
    `L${f(x0)} ${f(ys)}`,
    `C${f(x0)} ${f(ys - h * 0.17)} ${f(cx - w * 0.24)} ${f(y0 + h * 0.08)} ${f(cx)} ${f(y0)}`,
    `C${f(cx + w * 0.24)} ${f(y0 + h * 0.08)} ${f(x1)} ${f(ys - h * 0.17)} ${f(x1)} ${f(ys)}`,
    `L${f(x1)} ${f(y1)}`
  ].join(' ');
}
