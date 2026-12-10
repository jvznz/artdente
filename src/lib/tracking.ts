/**
 * Rastreamento para o Google Tag Manager (GTM-TNG4QZV8).
 * O código só empurra eventos para o dataLayer. Quais deles viram conversão
 * (Google Ads, GA4) é configurado no painel do GTM, sem mexer aqui.
 *
 * Eventos enviados:
 *  - whatsapp_click     clique em qualquer link wa.me
 *  - whatsapp_redirect  abertura automática do WhatsApp pela página /agendamento
 *  - schedule_click     clique em botão que leva para /agendamento (ainda não é conversão)
 *  - phone_click        clique em link tel:
 *  - email_click        clique em link mailto:
 *  - spa_page_view      troca de página dentro do site (a primeira carga o GTM já cobre)
 */

type DataLayerEvent = { event: string; [key: string]: unknown };

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

/** Descobre onde na página o botão está (id da seção mais próxima ou área fixa do layout). */
function locationOf(el: Element): string {
  if (el.closest('header')) return 'cabecalho';
  if (el.closest('footer')) return 'rodape';
  if (el.closest('[data-track-area]')) return el.closest('[data-track-area]')!.getAttribute('data-track-area')!;
  const section = el.closest('section[id], [id]');
  if (section && section.id && section.id !== 'root') return section.id;
  if (el.closest('.fixed')) return 'barra-fixa';
  return 'pagina';
}

function onClick(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
  if (!a) return;
  const href = a.getAttribute('href') || '';
  const base = {
    link_url: href.length > 200 ? href.slice(0, 200) : href,
    link_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80),
    click_location: a.getAttribute('data-track-local') || locationOf(a),
    page_path: window.location.pathname,
  };

  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href)) {
    track('whatsapp_click', base);
  } else if (href.startsWith('tel:')) {
    track('phone_click', base);
  } else if (href.startsWith('mailto:')) {
    track('email_click', base);
  } else if (href.startsWith('/agendamento')) {
    track('schedule_click', base);
  }
}

let started = false;
export function startTracking() {
  if (started || typeof document === 'undefined') return;
  started = true;
  document.addEventListener('click', onClick, { capture: true });
}
