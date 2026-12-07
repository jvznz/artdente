import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CLINIC, buildWhatsAppUrl } from '../data/clinicData';
import { WhatsIcon } from './WhatsIcon';

const LINKS = [
  { label: 'Início', to: '/', end: true },
  { label: 'Tratamentos', to: '/tratamentos', end: false },
  { label: 'Equipe', to: '/equipe', end: false },
  { label: 'Contato', to: '/contato', end: false },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Vim pelo site da ArtDente e gostaria de agendar minha avaliação.'
  );

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open
          ? 'bg-alabaster shadow-[0_1px_0_rgba(20,56,38,0.1)] md:bg-alabaster/95 md:backdrop-blur-md'
          : 'bg-alabaster'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <Link to="/" className="group flex items-center gap-2" aria-label="ArtDente, página inicial">
          <img
            src="/images/logo-icon.png"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 object-contain transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:-rotate-6"
          />
          <span className="leading-none">
            <span className="block font-serif text-[1.45rem] text-imperial-700">
              Art<span className="text-gold-600">Dente</span>
            </span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-imperial-700/60">
              Clínica odontológica
            </span>
          </span>
        </Link>

        <nav aria-label="Menu principal" className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-[15px] font-medium transition-colors ${
                  isActive ? 'text-imperial-800' : 'text-charcoal/70 hover:text-imperial-800'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute inset-x-3.5 -bottom-0.5 h-[3px] origin-left rounded-full bg-gold-500 transition-transform duration-300 [transition-timing-function:var(--ease-out)] ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="press ml-4 inline-flex items-center gap-2 rounded-full bg-imperial-700 py-2.5 pl-3.5 pr-5 text-sm font-semibold text-alabaster hover:bg-imperial-800"
          >
            <WhatsIcon className="h-4 w-4 text-gold-400" />
            Agendar
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          className="relative flex h-11 w-11 items-center justify-center rounded-full bg-imperial-700 md:hidden"
        >
          <span
            className={`absolute h-[2px] w-[18px] rounded bg-alabaster transition-transform duration-300 [transition-timing-function:var(--ease-out)] ${
              open ? 'rotate-45' : '-translate-y-[4px]'
            }`}
          />
          <span
            className={`absolute h-[2px] rounded bg-gold-400 transition-all duration-300 [transition-timing-function:var(--ease-out)] ${
              open ? 'w-[18px] -rotate-45 bg-alabaster' : 'w-[12px] translate-x-[3px] translate-y-[4px]'
            }`}
          />
        </button>
      </div>

      <div className="fold md:hidden" data-open={open}>
        <div>
          <nav className="mx-5 border-t border-imperial-900/10 pb-5 pt-2">
            {LINKS.map((link, i) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                style={{ transitionDelay: open ? `${60 + i * 40}ms` : '0ms' }}
                className={({ isActive }) =>
                  `flex items-baseline justify-between border-b border-imperial-900/10 py-3.5 font-serif text-2xl transition-[opacity,transform] duration-500 [transition-timing-function:var(--ease-out)] ${
                    open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
                  } ${isActive ? 'text-imperial-700' : 'text-charcoal/80'}`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && <span className="h-2 w-2 rounded-full bg-gold-500" />}
                  </>
                )}
              </NavLink>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-imperial-700 px-4 py-3.5 text-[15px] font-semibold text-alabaster"
            >
              <WhatsIcon className="h-5 w-5 text-gold-400" />
              Agendar pelo WhatsApp ({CLINIC.contact.phoneDisplay})
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
