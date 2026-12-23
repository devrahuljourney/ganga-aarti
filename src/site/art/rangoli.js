import { LOTUS_LAYERS } from './lotusPath';

// A hand-drawn rangoli: every stroke of the lotus mandala is traced by a glowing pen,
// mirrored around the centre, so `drawn` (0..1) reads like a pen moving in real time.

const GOLD = [198, 161, 91];
const CREAM = [239, 230, 214];

// dark: additive gold light on night. light: faint maroon ink on ivory with an amber pen.
export const THEMES = {
  dark: { blend: 'lighter', ink: GOLD, inkLit: CREAM, line: 0.8, haze: 0.09, ambient: true, tip: 0.95, spark: 1, wave: [255, 244, 220], waveAlpha: 0.95, waveHaze: [255, 214, 150], spin: 0.035, sprite: 'dark' },
  light: { blend: 'source-over', ink: [124, 29, 34], inkLit: [150, 96, 40], line: 0.26, haze: 0.05, ambient: false, tip: 0.85, spark: 0.8, wave: [190, 120, 40], waveAlpha: 0.6, waveHaze: [214, 160, 80], spin: 0, sprite: 'light' }
};
const WEIGHTS = [0.7, 1.5, 0.45, 1.5, 0.5, 0.6, 1.1, 0.6, 0.5];
const ARC_SPLIT = 8;
const MAX_SPARKS = 220;

const rgba = (c, a) => `rgba(${c[0] | 0}, ${c[1] | 0}, ${c[2] | 0}, ${a})`;
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const easeInOut = u => -(Math.cos(Math.PI * u) - 1) / 2;

const bezier = (c, t) => {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const d = 3 * u * t * t;
  const e = t * t * t;
  return [a * c[0] + b * c[2] + d * c[4] + e * c[6], a * c[1] + b * c[3] + d * c[5] + e * c[7]];
};

const rotate = (pts, angle) => {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return pts.map(([x, y]) => [x * cos - y * sin, x * sin + y * cos]);
};

// Even spacing by arc length so the pen moves at a steady speed along any curve.
function resample(raw) {
  const lengths = [0];
  for (let i = 1; i < raw.length; i++) lengths.push(lengths[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  const total = lengths[lengths.length - 1];
  const n = Math.max(8, Math.round(total / 2));
  const out = new Float32Array(n * 2);
  let j = 1;
  for (let i = 0; i < n; i++) {
    const target = (i / (n - 1)) * total;
    while (j < raw.length - 1 && lengths[j] < target) j++;
    const span = lengths[j] - lengths[j - 1] || 1;
    const f = Math.min(1, Math.max(0, (target - lengths[j - 1]) / span));
    out[i * 2] = raw[j - 1][0] + (raw[j][0] - raw[j - 1][0]) * f;
    out[i * 2 + 1] = raw[j - 1][1] + (raw[j][1] - raw[j - 1][1]) * f;
  }
  return out;
}

function sampleCurves(curves) {
  const pts = [];
  curves.forEach((c, ci) => {
    for (let i = ci ? 1 : 0; i <= 64; i++) pts.push(bezier(c, i / 64));
  });
  return pts;
}

function arc(r, a0, a1) {
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const a = a0 + ((a1 - a0) * i) / 24;
    pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return pts;
}

function buildLayers() {
  const total = WEIGHTS.reduce((a, b) => a + b, 0);
  let acc = 0;
  return LOTUS_LAYERS.map((layer, i) => {
    const start = acc / total;
    acc += WEIGHTS[i];
    const end = acc / total;

    if (layer.dot) {
      const groups = 4;
      const per = layer.count / groups;
      const dots = [];
      for (let s = 0; s < per; s++) {
        for (let g = 0; g < groups; g++) {
          const a = ((g * per + s) / layer.count) * Math.PI * 2 - Math.PI / 2;
          dots.push([Math.cos(a) * layer.dot, Math.sin(a) * layer.dot]);
        }
      }
      return { kind: 'dots', dots, start, end };
    }

    let raws = [];
    if (layer.circles) {
      layer.circles.forEach(r => {
        for (let k = 0; k < ARC_SPLIT; k++) {
          const a0 = (k / ARC_SPLIT) * Math.PI * 2 - Math.PI / 2;
          raws.push(arc(r, a0, a0 + (Math.PI * 2) / ARC_SPLIT));
        }
      });
    } else {
      const base = sampleCurves(layer.curves);
      for (let k = 0; k < layer.count; k++) raws.push(rotate(base, (((k * 360) / layer.count + layer.offset) * Math.PI) / 180));
    }

    const strokes = raws.map(resample);
    const full = new Path2D();
    strokes.forEach(s => {
      full.moveTo(s[0], s[1]);
      for (let p = 2; p < s.length; p += 2) full.lineTo(s[p], s[p + 1]);
    });
    return { kind: 'lines', strokes, full, start, end };
  });
}

function makeSprite(kind) {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  if (kind === 'light') {
    grad.addColorStop(0, 'rgba(236, 150, 50, 1)');
    grad.addColorStop(0.2, 'rgba(214, 120, 40, 0.7)');
    grad.addColorStop(0.5, 'rgba(200, 120, 50, 0.16)');
    grad.addColorStop(1, 'rgba(200, 120, 50, 0)');
  } else {
    grad.addColorStop(0, 'rgba(255, 248, 228, 1)');
    grad.addColorStop(0.18, 'rgba(255, 214, 140, 0.85)');
    grad.addColorStop(0.45, 'rgba(214, 150, 70, 0.28)');
    grad.addColorStop(1, 'rgba(198, 120, 50, 0)');
  }
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

let LAYERS = null;

export function createRangoli(canvas, stage = canvas, theme = THEMES.dark) {
  const ctx = canvas.getContext('2d');
  const layers = (LAYERS ||= buildLayers());
  const sprite = makeSprite(theme.sprite);
  const sparks = [];
  const state = { drawn: 0, flame: 0, wave: 0, bloom: 0, zoom: 1, rotate: 0 };
  let w = 0;
  let h = 0;
  let dpr = 1;
  let cx = 0;
  let cy = 0;
  let unit = 1;
  let spin = 0;

  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const box = canvas.getBoundingClientRect();
    const r = stage.getBoundingClientRect();
    cx = r.left - box.left + r.width / 2;
    cy = r.top - box.top + r.height / 2;
    unit = r.width / 600;
  }

  const glow = (x, y, size, alpha = 1) => {
    ctx.globalAlpha = alpha;
    ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
    ctx.globalAlpha = 1;
  };

  function spawn(x, y, rate, dt) {
    if (sparks.length >= MAX_SPARKS || Math.random() > rate * dt) return;
    const a = Math.random() * Math.PI * 2;
    const v = 12 + Math.random() * 34;
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 10, life: 1, decay: 0.8 + Math.random() * 0.9 });
  }

  function partial(stroke, u) {
    const n = stroke.length / 2;
    const k = u * (n - 1);
    const i = Math.floor(k);
    const f = k - i;
    const path = new Path2D();
    path.moveTo(stroke[0], stroke[1]);
    for (let p = 1; p <= i; p++) path.lineTo(stroke[p * 2], stroke[p * 2 + 1]);
    let tx = stroke[i * 2];
    let ty = stroke[i * 2 + 1];
    if (i < n - 1) {
      tx += (stroke[i * 2 + 2] - tx) * f;
      ty += (stroke[i * 2 + 3] - ty) * f;
    }
    path.lineTo(tx, ty);
    return { path, tx, ty };
  }

  function render(dt, time) {
    const { drawn, flame, wave, bloom, zoom } = state;
    spin += dt * theme.spin * (1 + bloom * 1.4);
    const turn = spin + state.rotate;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const s = unit * zoom;
    const px = 1 / s;

    // warm ambient light that grows as the rangoli fills in
    if (theme.ambient) {
      const amb = ctx.createRadialGradient(cx, cy, 0, cx, cy, 340 * s);
      amb.addColorStop(0, rgba(GOLD, 0.04 + 0.06 * drawn + 0.16 * bloom));
      amb.addColorStop(1, rgba(GOLD, 0));
      ctx.fillStyle = amb;
      ctx.fillRect(0, 0, w, h);
    }

    const cos = Math.cos(turn) * s * dpr;
    const sin = Math.sin(turn) * s * dpr;
    ctx.setTransform(cos, sin, -sin, cos, cx * dpr, cy * dpr);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.globalCompositeOperation = theme.blend;

    const paths = [];
    const tips = [];
    const dots = [];
    let freshDot = null;
    layers.forEach(layer => {
      if (drawn <= layer.start) return;
      const u = drawn >= layer.end ? 1 : easeInOut((drawn - layer.start) / (layer.end - layer.start));
      if (layer.kind === 'dots') {
        const shown = Math.floor(u * layer.dots.length);
        for (let i = 0; i < shown; i++) dots.push(layer.dots[i]);
        if (u < 1 && shown) freshDot = layer.dots.slice(Math.max(0, shown - 4), shown);
        return;
      }
      if (u >= 1) return paths.push(layer.full);
      layer.strokes.forEach(stroke => {
        const p = partial(stroke, u);
        paths.push(p.path);
        tips.push([p.tx, p.ty]);
      });
    });

    const ink = mix(theme.ink, theme.inkLit, bloom * 0.6);
    ctx.strokeStyle = rgba(theme.ink, theme.haze * (1 + 1.5 * bloom));
    ctx.lineWidth = 4.5 * px;
    paths.forEach(p => ctx.stroke(p));
    ctx.strokeStyle = rgba(ink, theme.line * (1 + 0.25 * bloom));
    ctx.lineWidth = (1 + bloom * 0.3) * px;
    paths.forEach(p => ctx.stroke(p));

    ctx.fillStyle = rgba(ink, Math.min(1, theme.line * 1.15));
    dots.forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    });
    if (freshDot) freshDot.forEach(([x, y]) => glow(x, y, 22 * px, 0.8));

    // ring of light travelling outward from the flame
    if (wave > 0 && wave < 1) {
      const R = wave * 340;
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, R + 6, 0, Math.PI * 2);
      ctx.arc(0, 0, Math.max(0, R - 46), 0, Math.PI * 2, true);
      ctx.clip();
      const fade = 1 - wave * 0.35;
      ctx.strokeStyle = rgba(theme.waveHaze, 0.35 * fade);
      ctx.lineWidth = 7 * px;
      layers.forEach(l => l.full && ctx.stroke(l.full));
      ctx.strokeStyle = rgba(theme.wave, theme.waveAlpha * fade);
      ctx.lineWidth = 1.6 * px;
      layers.forEach(l => l.full && ctx.stroke(l.full));
      ctx.restore();
    }

    // pen tips + embers
    const tipSize = (tips.length > 40 ? 16 : 26) * px;
    const rate = 34 / Math.max(1, tips.length);
    tips.forEach(([x, y]) => {
      glow(x, y, tipSize, theme.tip);
      spawn(x, y, rate * theme.spark, dt);
    });
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.life -= dt * p.decay;
      if (p.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.97;
      p.vy = p.vy * 0.97 - 14 * dt;
      glow(p.x, p.y, 9 * px * p.life, p.life * theme.tip);
    }

    // the diya flame at the centre stays upright while the mandala turns
    if (flame > 0) {
      ctx.setTransform(s * dpr, 0, 0, s * dpr, cx * dpr, cy * dpr);
      const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, 130 * flame);
      halo.addColorStop(0, `rgba(255, 196, 120, ${0.32 * flame})`);
      halo.addColorStop(1, 'rgba(255, 160, 80, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(-140, -140, 280, 280);

      const flicker = 1 + 0.06 * Math.sin(time * 13) + 0.04 * Math.sin(time * 23.7);
      const H = 34 * flame * flicker;
      const W = H * 0.42;
      const lean = Math.sin(time * 3.1) * W * 0.25;
      const body = ctx.createRadialGradient(0, -H * 0.05, 0, 0, -H * 0.2, H);
      body.addColorStop(0, 'rgba(255, 250, 232, 1)');
      body.addColorStop(0.35, 'rgba(255, 206, 120, 0.95)');
      body.addColorStop(1, 'rgba(220, 110, 40, 0)');
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.moveTo(lean, -H * 0.85);
      ctx.bezierCurveTo(W, -H * 0.35, W * 0.9, H * 0.18, 0, H * 0.18);
      ctx.bezierCurveTo(-W * 0.9, H * 0.18, -W, -H * 0.35, lean, -H * 0.85);
      ctx.fill();
    }

    ctx.globalCompositeOperation = 'source-over';
  }

  const busy = () => sparks.length > 0;

  return { state, resize, render, busy };
}
