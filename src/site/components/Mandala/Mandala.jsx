import { forwardRef } from 'react';

const ring = (count, render) =>
  Array.from({ length: count }, (_, i) => (
    <g key={i} transform={`rotate(${(i * 360) / count})`}>
      {render(i)}
    </g>
  ));

const Mandala = forwardRef(function Mandala({ className = '' }, ref) {
  return (
    <svg ref={ref} className={`mandala ${className}`} viewBox="-300 -300 600 600" fill="none" aria-hidden="true">
      {[120, 126, 196, 202, 236, 242, 290].map(r => (
        <circle key={r} r={r} pathLength="1" />
      ))}
      {ring(16, () => <path pathLength="1" d="M0-128C30-150 30-180 0-194-30-180-30-150 0-128Z" />)}
      {ring(48, () => <path pathLength="1" d="M0-204C7-212 7-224 0-233-7-224-7-212 0-204" />)}
      {ring(24, i => (i % 2 ? <path pathLength="1" d="M0-244C9-254 8-266 0-276-8-266-9-254 0-244" /> : <path pathLength="1" d="M0-243C17-258 14-280 0-296-14-280-17-258 0-243" />))}
      {ring(12, () => <path pathLength="1" d="M0-30C24-60 24-90 0-118-24-90-24-60 0-30Z" />)}
      <circle r="24" pathLength="1" />
    </svg>
  );
});

export default Mandala;
