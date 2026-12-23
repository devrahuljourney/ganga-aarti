import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { SiteProvider, useSite } from '../context/SiteProvider';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { useReducedMotion } from '../hooks/useReducedMotion';
import Layout from './layout/Layout';
import Splash from './layout/Splash/Splash';
import HomePage from './pages/HomePage';
import CeremoniesPage from './pages/CeremoniesPage';
import CeremonyPage from './pages/CeremonyPage';
import TeamPage from './pages/TeamPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import PolicyPage from './pages/PolicyPage';
import NotFoundPage from './pages/NotFoundPage';
import './art/art.css';

function Shell() {
  const reduced = useReducedMotion();
  const { setReady } = useSite();
  const [splash, setSplash] = useState(() => !reduced);
  useSmoothScroll(!reduced);

  useEffect(() => {
    if (reduced) setReady(true);
  }, [reduced, setReady]);

  return (
    <>
      {splash && <Splash onReveal={() => setReady(true)} onDone={() => setSplash(false)} />}
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="ceremonies" element={<CeremoniesPage />} />
          <Route path="ceremonies/:slug" element={<CeremonyPage />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="policies/:slug" element={<PolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}

export default function SiteApp() {
  return (
    <SiteProvider>
      <Shell />
    </SiteProvider>
  );
}
