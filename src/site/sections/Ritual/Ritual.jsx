import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../../../lib/gsap';
import { useSite } from '../../../context/SiteProvider';
import { useSmokeMood } from '../../components/Smoke/useSmokeMood';
import AartiLamp from '../../components/AartiLamp/AartiLamp';
import PetalRain from '../../components/PetalRain/PetalRain';
import SplitWords from '../../components/SplitWords/SplitWords';
import RiteStep from './RiteStep';
import RiteProgress from './RiteProgress';
import RiteNumeral from './RiteNumeral';
import './Ritual.css';

const TURNS_PER_STEP = 1;

export default function Ritual() {
  const { t, content, chime } = useSite();
  const steps = content.ritual.steps;
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  const current = useRef(0);
  useSmokeMood(ref, 'fire');

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const lamp = q('.ritual__lamp')[0];
      const trail = q('.ritual__trail')[0];
      const glow = q('.ritual__glow')[0];
      const radius = () => Math.min(window.innerWidth, window.innerHeight) * (window.innerWidth < 761 ? 0.13 : 0.11);
      const total = steps.length;

      const place = progress => {
        const turns = progress * total * TURNS_PER_STEP;
        const angle = turns * Math.PI * 2;
        const r = radius();
        const x = Math.sin(angle) * r;
        const y = -Math.cos(angle) * r;
        gsap.set(lamp, { x, y, rotate: Math.sin(angle) * 9 });
        gsap.set(glow, { x, y });
        gsap.set(trail, { strokeDashoffset: 1 - (turns % 1) });
        const index = Math.min(total - 1, Math.floor(progress * total));
        if (index !== current.current) {
          current.current = index;
          setStep(index);
          chime(440 + index * 90);
        }
      };

      place(0);
      const proxy = { p: 0 };
      gsap.to(proxy, {
        p: 1,
        ease: 'none',
        onUpdate: () => place(proxy.p),
        scrollTrigger: { trigger: ref.current, start: 'top top', end: () => `+=${total * 90}%`, pin: true, scrub: 0.8 }
      });

      gsap.from(q('.ritual__stage'), { scale: 0.6, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 70%' } });
    },
    { scope: ref, dependencies: [steps.length], revertOnUpdate: true }
  );

  return (
    <section ref={ref} className="ritual" id="ritual">
      <RiteNumeral index={step} />
      <div className="ritual__copy">
        <span className="eyebrow">{t(content.ritual.eyebrow)}</span>
        <SplitWords as="h2" className="ritual__title" text={t(content.ritual.title)} />
        <div className="ritual__steps">
          {steps.map((item, i) => (
            <RiteStep key={i} index={i} name={t(item.name)} line={t(item.line)} active={i === step} />
          ))}
        </div>
        <RiteProgress count={steps.length} active={step} labels={steps.map(item => t(item.name))} />
      </div>
      <div className="ritual__stage">
        <svg className="ritual__orbit" viewBox="-100 -100 200 200" aria-hidden="true">
          <circle className="ritual__track" r="90" />
          <circle className="ritual__trail" r="90" pathLength="1" />
        </svg>
        <div className="ritual__glow" />
        <div className="ritual__lamp">
          <AartiLamp litTiers={step + 1} />
        </div>
        <PetalRain active={step === steps.length - 1} count={34} />
      </div>
    </section>
  );
}
