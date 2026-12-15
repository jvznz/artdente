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
 *  - instagram_click    clique no link do Instagram (não é conversão)
 *  - spa_page_view      troca de página dentro do site (a primeira carga o GTM já cobre)
 */

type DataLayerEvent = { event: string; [key: string]: unknown };

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
    gtag?: (...args: unknown[]) => void;
    gtag_report_conversion?: (url?: string) => boolean;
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
    // Conversão do Google Ads. Sem url: o link segue normalmente (nova aba), sem mexer no redirecionamento.
    fireConversion();
  } else if (href.startsWith('tel:')) {
    track('phone_click', base);
    fireConversion(); // ligação também é lead: mesma conversão "Lead - WhatsApp" do Ads
  } else if (href.startsWith('mailto:')) {
    track('email_click', base);
  } else if (/^https?:\/\/(www\.)?instagram\.com\//i.test(href)) {
    track('instagram_click', base);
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

const CONSENT_KEY = 'artdente-consent';
export type ConsentChoice = 'granted' | 'denied';

export function getConsent(): ConsentChoice | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

/** Grava a escolha e avisa o GTM (Consent Mode v2). */
export function setConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    /* navegador bloqueou o armazenamento: vale só nesta visita */
  }
  const v = choice;
  // gtag() é definido no index.html (antes do GTM), no formato que o Consent Mode exige.
  window.gtag?.('consent', 'update', {
    ad_storage: v,
    ad_user_data: v,
    ad_personalization: v,
    analytics_storage: v,
  });
  track('consent_update', { consent_choice: choice });
  window.dispatchEvent(new Event('artdente-consent-change'));
}

/**
 * Trava anti-dobro: no máximo 1 conversão a cada 30 s por visitante.
 * Cobre toque duplo, clicar no botão e depois no link do mesmo contato e o clique manual
 * na página /agendamento depois do redirecionamento automático.
 */
const JANELA_MS = 30_000;
let ultimaConversao = 0;

/** Retorna true se a conversão foi enviada, false se foi barrada pela trava. */
function fireConversion(url?: string): boolean {
  const agora = Date.now();
  if (agora - ultimaConversao < JANELA_MS) return false;
  if (typeof window.gtag_report_conversion !== 'function') return false;
  ultimaConversao = agora;
  window.gtag_report_conversion(url);
  return true;
}

/**
 * Conversão do Google Ads seguida de um redirecionamento (página /agendamento).
 * Se o Google não responder (bloqueador, rede lenta), vai ao WhatsApp mesmo assim após 1 s.
 */
export function reportConversionThenGo(url: string) {
  let gone = false;
  const go = () => {
    if (gone) return;
    gone = true;
    window.location.href = url;
  };
  window.setTimeout(go, 1000);
  if (!fireConversion(url)) go();
}
