import { useEffect, useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ScrollTrigger } from '../../lib/gsap';
import { scroller } from '../../lib/scroller';
import { useSite } from '../../context/SiteProvider';
import Nav from './Nav/Nav';
import Footer from './Footer/Footer';
import MobileBar from './MobileBar/MobileBar';
import PageTransition from './PageTransition/PageTransition';

export default function Layout() {
  const { pathname } = useLocation();
  const { lang } = useSite();

  useLayoutEffect(() => {
    scroller.top();
  }, [pathname]);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const timer = setTimeout(refresh, 300);
    document.fonts?.ready.then(refresh);
    return () => clearTimeout(timer);
  }, [pathname, lang]);

  return (
    <>
      <Nav />
      <main key={pathname}>
        <Outlet />
      </main>
      <Footer />
      <MobileBar />
      <PageTransition />
    </>
  );
}
