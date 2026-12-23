import { useRef } from 'react';
import { useDraw } from './useDraw';

const ICONS = {
  kalash: [
    'M14 30C14 39.5 34 39.5 34 30C34 24.5 29.5 21 24 21C18.5 21 14 24.5 14 30Z',
    'M19 21V17.5H29V21',
    'M16.5 17.5H31.5',
    'M24 17.5C21 13.5 16.5 12.5 13 14C16.5 16 20 17 24 17.5',
    'M24 17.5C27 13.5 31.5 12.5 35 14C31.5 16 28 17 24 17.5',
    'M24 13.5C22 12 21.5 9.5 24 6.5C26.5 9.5 26 12 24 13.5',
    'M17 30H31',
    'M19.5 39.5H28.5M21 42.5H27'
  ],
  deepak: [
    'M7 29C11 37.5 37 37.5 41 29C33.5 27 14.5 27 7 29Z',
    'M20 36.5L19 40H29L28 36.5',
    'M34 27.5C31 24 31 19.5 34.5 14C38 19.5 38 24 35 27.5',
    'M34.6 26C33.6 24.5 33.6 22.5 34.6 20.5C35.6 22.5 35.6 24.5 34.6 26',
    'M13 31.5H27'
  ],
  ghanti: [
    'M24 4.5V13',
    'M21 6.5H27',
    'M14.5 34C15 22.5 18.5 14.5 24 14.5C29.5 14.5 33 22.5 33.5 34',
    'M11 34H37',
    'M24 34V38.5',
    'M22.5 40A1.5 1.5 0 1 0 25.5 40A1.5 1.5 0 1 0 22.5 40',
    'M17 27H31'
  ],
  shankh: [
    'M9 30C9 19.5 19 11 30 12.5C38 13.5 41 21 37 27.5C33 34 23 36.5 16.5 34L8.5 38.5Z',
    'M30 12.5C34 16 33.5 22 28.5 23C24.5 24 22 20.5 25 18',
    'M14 31.5L18.5 25.5',
    'M18.5 33.5L23 27',
    'M23.5 34.5L27 28.5'
  ],
  lotus: [
    'M24 36C18 28.5 18.5 18.5 24 11.5C29.5 18.5 30 28.5 24 36Z',
    'M24 36C16 34.5 10 28.5 9 20.5C16 21.5 21 27 24 36',
    'M24 36C32 34.5 38 28.5 39 20.5C32 21.5 27 27 24 36',
    'M10 40.5H38',
    'M16 43.5H32'
  ],
  phone: [
    'M15 8H21L24 15.5L20 18C21.5 22 25.5 26 29.5 27.5L32 23.5L40 26.5V32.5C40 33.6 39.1 34.5 38 34.5C24.5 34.5 13.5 23.5 13.5 10C13.5 8.9 14.4 8 15 8Z',
    'M29 8.5C33.5 9.5 37 13 38 17.5',
    'M28.5 13C31 13.6 32.9 15.5 33.5 18'
  ]
};

export default function LineIcon({ name, className = '', size = 48, draw = true }) {
  const ref = useRef(null);
  useDraw(ref, { duration: 1.6, stagger: 0.12, dependencies: [name], start: draw ? 'top 90%' : 'top bottom' });

  return (
    <svg ref={ref} className={`line-icon ${className}`} width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {(ICONS[name] || ICONS.lotus).map((d, i) => (
        <path key={i} data-draw pathLength="1" d={d} />
      ))}
    </svg>
  );
}
