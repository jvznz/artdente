import { useEffect, useState } from 'react';
import { buildWhatsAppUrl } from '../data/clinicData';
import { getOpenStatus } from '../lib/clinicHours';
import { WhatsIcon } from './WhatsIcon';

/** Barra fixa no celular. Aparece depois que o botão do topo sai da tela, para não repetir. */
export function StickyWhatsAppBar() {
  const [visible, setVisible] = useState(false);
  const status = getOpenStatus();
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Vim pelo site da ArtDente e gostaria de agendar minha avaliação.'
  );

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-500 [transition-timing-function:var(--ease-out)] md:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-[120%] opacity-0'
      }`}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        className="press pointer-events-auto mx-auto flex max-w-md items-center gap-3 rounded-[20px] bg-imperial-800 py-2 pl-4 pr-2 text-alabaster shadow-[0_18px_40px_-14px_rgba(5,17,11,0.7)]"
      >
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-[15px] font-semibold">Agendar minha avaliação</span>
          <span className="mt-0.5 flex items-center gap-1.5 truncate text-[13px] text-alabaster/70">
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${status.open ? 'bg-[#5fd08f]' : 'bg-gold-400'}`}
            />
            {status.text}
          </span>
        </span>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold-500 text-imperial-900">
          <WhatsIcon className="h-5 w-5" />
        </span>
      </a>
    </div>
  );
}
