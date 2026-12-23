import { forwardRef } from 'react';
import { CENTER, CROWN_Y, TIERS } from './geometry';
import LampTier from './LampTier';
import LampFlame from './LampFlame';
import './AartiLamp.css';

const AartiLamp = forwardRef(function AartiLamp({ litTiers = 4, crownLit = true, className = '' }, ref) {
  return (
    <svg ref={ref} className={`aarti-lamp ${className}`} viewBox="0 0 300 600" aria-hidden="true">
      <defs>
        <linearGradient id="lamp-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6b4410" />
          <stop offset="0.3" stopColor="#f6d27a" />
          <stop offset="0.5" stopColor="#fff0b8" />
          <stop offset="0.72" stopColor="#c98f2e" />
          <stop offset="1" stopColor="#5a370b" />
        </linearGradient>
        <linearGradient id="lamp-brass-dark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a2206" />
          <stop offset="0.45" stopColor="#a8701f" />
          <stop offset="1" stopColor="#2e1a04" />
        </linearGradient>
        <linearGradient id="lamp-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff2b0" />
          <stop offset="0.35" stopColor="#ffc23a" />
          <stop offset="0.75" stopColor="#ff6a1a" />
          <stop offset="1" stopColor="#e0217a" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="lamp-glow">
          <stop offset="0" stopColor="#ffb648" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff6a1a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lamp-aura">
          <stop offset="0" stopColor="#ffb648" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ff6a1a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={CENTER - 5} y={CROWN_Y + 10} width="10" height="380" rx="4" fill="url(#lamp-brass)" />
      {TIERS.map(tier => (
        <circle key={`knob${tier.index}`} cx={CENTER} cy={tier.y - 30} r="8" fill="url(#lamp-brass)" />
      ))}
      {[...TIERS].map(tier => <LampTier key={tier.index} tier={tier} lit={tier.index < litTiers} />)}
      <g className={`lamp-tier ${crownLit ? 'is-lit' : ''}`}>
        <ellipse cx={CENTER} cy={CROWN_Y + 12} rx="20" ry="6" fill="url(#lamp-brass)" />
        <LampFlame x={CENTER} y={CROWN_Y + 8} size={2.2} />
      </g>
      <path d="M150 380 C150 420 136 436 150 452 C164 436 150 420 150 380 Z" fill="url(#lamp-brass)" />
      <circle cx="150" cy="462" r="13" fill="url(#lamp-brass)" />
      <path d="M150 470 C150 520 186 540 250 560" stroke="url(#lamp-brass-dark)" strokeWidth="16" strokeLinecap="round" fill="none" />
      <path d="M150 470 C150 520 186 540 250 560" stroke="url(#lamp-brass)" strokeWidth="8" strokeLinecap="round" fill="none" />
    </svg>
  );
});

export default AartiLamp;
