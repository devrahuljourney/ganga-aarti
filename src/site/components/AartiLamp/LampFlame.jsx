export default function LampFlame({ x, y, size = 1, delay = 0 }) {
  return (
    <g className="lamp-flame" transform={`translate(${x} ${y}) scale(${size})`}>
      <g className="lamp-flame__body" style={{ animationDelay: `${delay}s` }}>
        <ellipse cx="0" cy="-10" rx="14" ry="18" fill="url(#lamp-glow)" />
        <path d="M0 0 C-6 -5 -7 -16 0 -30 C7 -16 6 -5 0 0 Z" fill="url(#lamp-flame)" />
        <path d="M0 -1 C-2.5 -4 -3 -9 0 -15 C3 -9 2.5 -4 0 -1 Z" fill="#fffbe6" />
      </g>
    </g>
  );
}
