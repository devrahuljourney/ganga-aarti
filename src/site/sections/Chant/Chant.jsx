import { useRef } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import Marquee from '../../components/Marquee/Marquee';
import './Chant.css';

export default function Chant() {
  const { t, content } = useSite();
  const ref = useRef(null);
  const words = content.chant.map(t);

  useGSAP(
    () => {
      gsap.fromTo(ref.current, { rotate: -4 }, { rotate: 3, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="chant" aria-label={words.join(', ')}>
      <Marquee className="chant__row chant__row--fill" items={words} speed={38} />
      <Marquee className="chant__row chant__row--line" items={[...words].reverse()} speed={46} reverse />
    </section>
  );
}
