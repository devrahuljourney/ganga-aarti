import LampFlame from './LampFlame';

export default function LampTier({ tier, lit }) {
  const { y, rx, ry, flames, index } = tier;
  return (
    <g className={`lamp-tier ${lit ? 'is-lit' : ''}`} data-tier={index}>
      <ellipse className="lamp-tier__aura" cx="150" cy={y - 14} rx={rx * 1.5} ry={ry * 4} fill="url(#lamp-aura)" />
      {flames.filter(f => f.depth < 0.5).map((f, i) => <LampFlame key={`b${i}`} x={f.x} y={f.y} size={0.95} delay={(i * 0.07) % 0.4} />)}
      <ellipse cx="150" cy={y + 6} rx={rx} ry={ry * 1.25} fill="url(#lamp-brass-dark)" />
      <ellipse cx="150" cy={y} rx={rx} ry={ry} fill="url(#lamp-brass)" />
      <ellipse cx="150" cy={y - 1} rx={rx * 0.82} ry={ry * 0.62} fill="#4a2a0c" opacity="0.55" />
      {flames.filter(f => f.depth >= 0.5).map((f, i) => <LampFlame key={`f${i}`} x={f.x} y={f.y} size={0.95 + f.depth * 0.4} delay={(i * 0.11) % 0.5} />)}
    </g>
  );
}
