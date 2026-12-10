import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getConsent, setConsent } from '../lib/tracking';

/**
 * Aviso de cookies (LGPD). Aceitar e Recusar têm o mesmo peso visual de propósito:
 * recusar não pode ser mais difícil que aceitar.
 * Reabre pelo evento "artdente-open-consent" (link "Preferências de cookies" no rodapé).
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (getConsent() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener('artdente-open-consent', reopen);
    return () => window.removeEventListener('artdente-open-consent', reopen);
  }, []);

  useEffect(() => {
    if (!open) {
      setShown(false);
      return;
    }
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, [open]);

  if (!open) return null;

  const choose = (c: 'granted' | 'denied') => {
    setConsent(c);
    setShown(false);
    window.setTimeout(() => setOpen(false), 350);
  };

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
      className={`fixed inset-x-0 bottom-0 z-[60] px-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-500 [transition-timing-function:var(--ease-out)] sm:px-5 ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-[110%] opacity-0'
      }`}
    >
      <div className="mx-auto max-w-3xl rounded-[22px] bg-imperial-800 p-5 text-alabaster shadow-[0_24px_60px_-18px_rgba(5,17,11,0.85)] ring-1 ring-gold-400/25 sm:flex sm:items-end sm:gap-6 sm:p-6">
        <div className="min-w-0 flex-1">
          <p id="cookie-title" className="font-serif text-[1.2rem] leading-tight text-gold-300">
            Cookies, só se você deixar
          </p>
          <p id="cookie-desc" className="mt-2 text-[14px] leading-relaxed text-alabaster/80">
            Usamos cookies para entender quantas pessoas visitam o site e medir se nossos anúncios
            funcionam. Eles ficam desligados até você escolher. Dá para mudar de ideia a qualquer
            momento pelo rodapé do site.{' '}
            <Link to="/politica-de-privacidade" className="font-semibold text-gold-300 underline underline-offset-4">
              Política de Privacidade
            </Link>
          </p>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-0 sm:w-[280px] sm:shrink-0">
          <button
            type="button"
            onClick={() => choose('denied')}
            className="press min-h-[48px] rounded-2xl border border-alabaster/35 px-4 text-[15px] font-semibold text-alabaster hover:bg-alabaster/10"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => choose('granted')}
            className="press min-h-[48px] rounded-2xl bg-gold-500 px-4 text-[15px] font-semibold text-imperial-900 hover:bg-gold-400"
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}
