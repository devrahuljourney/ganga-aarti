import { forwardRef } from 'react';
import './Diya.css';

const Diya = forwardRef(function Diya({ className = '', lit = true }, ref) {
  return (
    <svg ref={ref} className={`diya ${lit ? 'is-lit' : ''} ${className}`} viewBox="0 0 200 190" aria-hidden="true">
      <defs>
        <radialGradient id="diya-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffd27a" stopOpacity="0.9" />
          <stop offset="0.35" stopColor="#ff8a2a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ff5a1f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="diya-clay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9772f" />
          <stop offset="0.55" stopColor="#9c3f15" />
          <stop offset="1" stopColor="#4a1a08" />
        </linearGradient>
        <linearGradient id="diya-oil" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3b1606" />
          <stop offset="0.8" stopColor="#7a3a10" />
          <stop offset="1" stopColor="#ffb347" />
        </linearGradient>
        <radialGradient id="diya-flame-outer" cx="50%" cy="80%" r="75%">
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset="0.3" stopColor="#ffd25e" />
          <stop offset="0.65" stopColor="#ff7f24" />
          <stop offset="1" stopColor="#e0217a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="diya-flame-inner" cx="50%" cy="85%" r="70%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#fff3c2" />
          <stop offset="1" stopColor="#ffd25e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="diya-glow" cx="172" cy="78" r="70" fill="url(#diya-glow)" />
      <ellipse cx="100" cy="176" rx="40" ry="6" fill="#2a0e04" opacity="0.6" />
      <path d="M78 156 Q100 176 122 156 L118 168 Q100 176 82 168 Z" fill="#6b2a0c" />
      <path d="M12 118 C20 156 70 168 108 166 C148 164 172 146 188 112 C168 122 140 126 108 126 C70 126 34 124 12 118 Z" fill="url(#diya-clay)" />
      <path d="M12 118 C40 108 150 104 188 112 C162 124 40 128 12 118 Z" fill="url(#diya-oil)" />
      <g className="diya-dots" fill="#ffc36b" opacity="0.7">
        {[40, 62, 84, 106, 128, 150].map(x => (
          <circle key={x} cx={x} cy={140 + Math.sin(x / 30) * 2} r="2.2" />
        ))}
      </g>
      <path d="M176 112 Q180 104 182 98" stroke="#2b1408" strokeWidth="3" strokeLinecap="round" fill="none" />
      <g className="diya-flame" transform="translate(182 100)">
        <path className="diya-flame__outer" d="M0 0 C-14 -12 -16 -38 0 -78 C16 -38 14 -12 0 0 Z" fill="url(#diya-flame-outer)" />
        <path className="diya-flame__inner" d="M0 -2 C-6 -8 -7 -22 0 -40 C7 -22 6 -8 0 -2 Z" fill="url(#diya-flame-inner)" />
      </g>
    </svg>
  );
});

export default Diya;
