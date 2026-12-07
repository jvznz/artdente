import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { StickyWhatsAppBar } from './StickyWhatsAppBar';
import { scrollToTop, startSmoothScroll } from '../lib/smoothScroll';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    startSmoothScroll();
  }, []);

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
    </div>
  );
}
