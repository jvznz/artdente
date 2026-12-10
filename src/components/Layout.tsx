import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { StickyWhatsAppBar } from './StickyWhatsAppBar';
import { CookieBanner } from './CookieBanner';
import { scrollToTop, startSmoothScroll } from '../lib/smoothScroll';
import { startTracking, track } from '../lib/tracking';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    startSmoothScroll();
    startTracking();
  }, []);

  // Troca de página dentro do site (a primeira carga já é medida pelo GTM)
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    track('spa_page_view', { page_path: pathname, page_title: document.title });
  }, [pathname]);

  useEffect(() => {
    scrollToTop();
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-alabaster text-charcoal">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <StickyWhatsAppBar />
      <CookieBanner />
    </div>
  );
}
