import { useEffect, useState } from 'react';
import { ScrollTrigger } from '../lib/gsap';
import { SiteProvider, useSite } from '../context/SiteProvider';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { useReducedMotion } from '../hooks/useReducedMotion';
import SmokeField from './components/Smoke/SmokeField';
import FlameCursor from './components/FlameCursor/FlameCursor';
import Intro from './sections/Intro/Intro';
import Nav from './sections/Nav/Nav';
import Hero from './sections/Hero/Hero';
import Chant from './sections/Chant/Chant';
import Ritual from './sections/Ritual/Ritual';
import Occasions from './sections/Occasions/Occasions';
import Lead from './sections/Lead/Lead';
import Moments from './sections/Moments/Moments';
import Enquiry from './sections/Enquiry/Enquiry';
import Footer from './sections/Footer/Footer';
import MobileBar from './sections/MobileBar/MobileBar';

function SiteShell() {
  const reduced = useReducedMotion();
  const { setReady, lang } = useSite();
  const [intro, setIntro] = useState(() => !reduced);
  useSmoothScroll(!reduced);

  useEffect(() => {
    if (reduced) setReady(true);
  }, [reduced, setReady]);

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lang]);

  return (
    <>
      {!reduced && <SmokeField />}
      <FlameCursor />
      <div className="grain" aria-hidden="true" />
      {intro && <Intro onReveal={() => setReady(true)} onDone={() => setIntro(false)} />}
      <Nav />
      <main>
        <Hero />
        <Chant />
        <Ritual />
        <Occasions />
        <Lead />
        <Moments />
        <Enquiry />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}

export default function SitePage() {
  return (
    <SiteProvider>
      <SiteShell />
    </SiteProvider>
  );
}
