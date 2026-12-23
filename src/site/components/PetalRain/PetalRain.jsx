import { useMemo } from 'react';
import './PetalRain.css';

export default function PetalRain({ count = 28, active = true, className = '' }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: `${(i * 37.7) % 100}%`,
        delay: `${-((i * 1.37) % 9)}s`,
        duration: `${7 + ((i * 2.3) % 6)}s`,
        size: `${10 + ((i * 7) % 12)}px`,
        hue: i % 3
      })),
    [count]
  );

  return (
    <div className={`petal-rain ${active ? 'is-active' : ''} ${className}`} aria-hidden="true">
      {petals.map((petal, i) => (
        <span
          key={i}
          className={`petal-rain__petal petal-rain__petal--${petal.hue}`}
          style={{ left: petal.left, animationDelay: petal.delay, animationDuration: petal.duration, width: petal.size, height: petal.size }}
        />
      ))}
    </div>
  );
}
