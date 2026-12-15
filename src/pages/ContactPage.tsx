import { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Mail, MapPin, Navigation, Phone, RotateCw } from 'lucide-react';
import { CLINIC, buildWhatsAppUrl } from '../data/clinicData';
import { useReveal } from '../lib/useReveal';
import { WhatsIcon } from '../components/WhatsIcon';
import { InstaIcon } from '../components/InstaIcon';
import { FachadaDesenhada, ReguaHorario } from './HomePage';

/* Textos originais do site; aqui muda só o visual. */

const MSG_PADRAO = 'Olá! Gostaria de agendar uma consulta na ArtDente.';

export function ContactPage() {
  const topo = useReveal<HTMLElement>();
  const corpo = useReveal<HTMLElement>();
  const local = useReveal<HTMLElement>();
  const [params] = useSearchParams();
  const [vista, setVista] = useState<'fachada' | 'mapa'>('fachada');

  // Os botões de agendar das outras páginas chegam aqui com a mensagem pronta:
  // ela vai direto para o WhatsApp (antes o botão apontava de volta para esta página).
  const mensagem = params.get('mensagem') || MSG_PADRAO;
  const assunto = params.get('assunto');
  const whatsappUrl = buildWhatsAppUrl(mensagem);

  const { hash } = useLocation();

  useEffect(() => {
    document.title = 'Contato e Localização | ArtDente — Guamá, Belém - PA';
  }, []);

  // vindo de um botão "Agendar", desce direto até a mensagem pronta
  useEffect(() => {
    if (hash !== '#agendar') return;
    const t = window.setTimeout(() => document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth' }), 350);
    return () => window.clearTimeout(t);
  }, [hash]);

  const encodedAddress = encodeURIComponent(CLINIC.address.mapsQuery);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
  const wazeUrl = `https://waze.com/ul?q=${encodedAddress}`;
  const embedMapUrl =
    'https://www.openstreetmap.org/export/embed.html?bbox=-48.4742%2C-1.4682%2C-48.4646%2C-1.4614&layer=mapnik&marker=-1.4648%2C-48.4694';

  return (
    <>
      {/* Topo: o cartão de visita da clínica, que vira com um toque */}
      <section ref={topo} className="relative overflow-hidden bg-imperial-700 text-alabaster">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_100%_0%,rgba(197,160,89,0.2),transparent_60%),radial-gradient(60%_70%_at_0%_100%,rgba(95,158,123,0.25),transparent_60%)]"
        />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 pb-14 pt-8 sm:px-8 md:grid-cols-12 md:items-center md:gap-12 md:pb-20 md:pt-14">
          <div className="md:col-span-6">
            <nav aria-label="Caminho" className="rise text-[13px] text-gold-300/90">
              <Link to="/" className="hover:underline">
                Início
              </Link>
              <span className="mx-2 text-alabaster/40">/</span>
              <span className="text-alabaster">Contato</span>
            </nav>
            <h1 className="rise mt-4 font-serif text-[3rem] leading-[0.98] sm:text-6xl md:text-[4.4rem]" style={{ ['--d' as string]: '80ms' }}>
              Contato e Localização
            </h1>
            <p className="rise mt-5 max-w-md text-[17px] leading-relaxed text-alabaster/80" style={{ ['--d' as string]: '160ms' }}>
              Agende pelo WhatsApp ou venha nos visitar no Guamá, Belém.
            </p>
          </div>
          <div className="rise md:col-span-6" style={{ ['--d' as string]: '160ms' }}>
            <CartaoVisita />
          </div>
        </div>
        <span aria-hidden="true" className="block h-[6px] bg-[linear-gradient(90deg,#8e6d30,#d9c28f_50%,#8e6d30)]" />
      </section>

      {/* Agendar: a mensagem já pronta, do jeito que vai chegar no WhatsApp */}
      <section id="agendar" ref={corpo} className="scroll-mt-20 bg-alabaster">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-12 sm:px-8 md:grid-cols-12 md:gap-12 md:py-20">
          <div className="md:col-span-6">
            <div className="rise overflow-hidden rounded-[18px] bg-white shadow-[0_1px_0_rgba(20,56,38,0.08),0_30px_50px_-36px_rgba(5,17,11,0.6)]">
              <div className="flex items-center gap-3 bg-imperial-700 px-4 py-3 text-alabaster">
                <img src="/images/logo-icon.png" alt="" width={40} height={40} className="h-10 w-10 rounded-full bg-alabaster p-1" />
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block font-serif text-[1.1rem]">
                    Art<span className="text-gold-300">Dente</span>
                  </span>
                  <span className="block text-[12px] text-alabaster/65">{CLINIC.contact.phoneDisplay}</span>
                </span>
                <WhatsIcon className="h-5 w-5 text-gold-300" />
              </div>
              <div className="conversa relative px-4 pb-5 pt-6">
                {assunto && (
                  <p className="mx-auto mb-4 w-fit rounded-full bg-linen px-3 py-1 text-center text-[12px] font-semibold text-imperial-700">
                    {assunto}
                  </p>
                )}
                <div className="balao ml-auto max-w-[85%] rounded-[16px] rounded-br-[4px] bg-[#e6f2ea] px-4 py-3 text-[15px] leading-relaxed text-charcoal shadow-[0_1px_0_rgba(20,56,38,0.12)]">
                  {mensagem}
                  <span className="mt-1 flex items-center justify-end gap-1 text-[11px] text-charcoal/45">
                    agora
                    <svg viewBox="0 0 18 10" className="h-2.5 w-4 text-letreiro" aria-hidden="true">
                      <path d="M1 5.5l3 3L10 1.5M7 8.5l1 0L15 1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="border-t border-imperial-900/10 p-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press flex items-center justify-between gap-4 rounded-[14px] bg-imperial-700 py-2.5 pl-5 pr-2.5 text-alabaster hover:bg-imperial-800"
                >
                  <span className="text-[16px] font-semibold">Chamar no WhatsApp</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500 text-imperial-900">
                    <WhatsIcon className="h-5 w-5" />
                  </span>
                </a>
              </div>
            </div>

            <ul className="mt-6 space-y-2">
              <li className="rise">
                <a href={`tel:+${CLINIC.contact.whatsappNumber}`} className="group flex items-center gap-4 rounded-[14px] bg-white p-3 pr-4 shadow-[0_1px_0_rgba(20,56,38,0.08)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linen text-imperial-700 transition-colors duration-300 group-hover:bg-imperial-700 group-hover:text-gold-400">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-700">Telefone / WhatsApp</span>
                    <span className="mt-1 block text-[16px] font-semibold text-imperial-800">{CLINIC.contact.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li className="rise" style={{ ['--d' as string]: '70ms' }}>
                <a href={`mailto:${CLINIC.contact.email}`} className="group flex items-center gap-4 rounded-[14px] bg-white p-3 pr-4 shadow-[0_1px_0_rgba(20,56,38,0.08)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linen text-imperial-700 transition-colors duration-300 group-hover:bg-imperial-700 group-hover:text-gold-400">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-700">E-mail</span>
                    <span className="mt-1 block break-all text-[15px] font-semibold text-imperial-800">{CLINIC.contact.email}</span>
                  </span>
                </a>
              </li>
              <li className="rise" style={{ ['--d' as string]: '140ms' }}>
                <a href={CLINIC.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-[14px] bg-white p-3 pr-4 shadow-[0_1px_0_rgba(20,56,38,0.08)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linen text-imperial-700 transition-colors duration-300 group-hover:bg-imperial-700 group-hover:text-gold-400">
                    <InstaIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-700">Instagram</span>
                    <span className="mt-1 block text-[16px] font-semibold text-imperial-800">{CLINIC.contact.instagramHandle}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-6">
            <div className="rise">
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-700">Endereço</p>
              <p className="mt-2 font-serif text-[1.7rem] leading-snug text-imperial-800">{CLINIC.address.street}</p>
              <p className="mt-1 text-[16px] text-charcoal/70">
                {CLINIC.address.neighborhood}, {CLINIC.address.city} - {CLINIC.address.state}
              </p>
              <p className="mt-0.5 text-[14px] text-charcoal/55">CEP {CLINIC.address.zipCode}</p>
            </div>
            <div className="rise mt-7" style={{ ['--d' as string]: '100ms' }}>
              <ReguaHorario />
            </div>
          </div>
        </div>
      </section>

      {/* Onde fica: a fachada desenhada ou o mapa */}
      <section ref={local} className="border-t border-imperial-900/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-20">
          <div className="rise flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="flex items-center gap-2 font-serif text-[1.8rem] leading-tight text-imperial-800">
              <MapPin className="h-6 w-6 text-gold-600" />
              {CLINIC.address.neighborhood}, {CLINIC.address.city}
            </p>
            <div role="tablist" aria-label="Como ver o local" className="relative grid w-full grid-cols-2 rounded-full bg-linen p-1 sm:w-64">
              <span
                aria-hidden="true"
                className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-imperial-700 transition-transform duration-500 [transition-timing-function:var(--ease-out)]"
                style={{ transform: vista === 'mapa' ? 'translateX(100%)' : 'none' }}
              />
              {(['fachada', 'mapa'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  role="tab"
                  aria-selected={vista === v}
                  onClick={() => setVista(v)}
                  className={`relative z-10 rounded-full py-2.5 text-[14px] font-semibold capitalize transition-colors duration-300 ${
                    vista === v ? 'text-alabaster' : 'text-imperial-700'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end md:gap-8">
          <div className="rise -mx-5 sm:mx-0 md:col-span-8" style={{ ['--d' as string]: '100ms' }}>
            <div className="relative">
              <div className={`transition-opacity duration-500 ${vista === 'fachada' ? 'opacity-100' : 'pointer-events-none absolute inset-0 opacity-0'}`}>
                <FachadaDesenhada />
              </div>
              {vista === 'mapa' && (
                <>
                  {/* Celular: toque abre o mapa no app do aparelho (rota, GPS, sem prender a rolagem) */}
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${CLINIC.address.street} no Google Maps`}
                    className="localizador marquise is-shown relative flex aspect-[4/4.2] flex-col items-center justify-center overflow-hidden bg-imperial-700 text-alabaster sm:aspect-[4/3.6] md:hidden"
                  >
                    <span aria-hidden="true" className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(245,246,241,0.9)_1px,transparent_1px),linear-gradient(90deg,rgba(245,246,241,0.9)_1px,transparent_1px)] [background-size:32px_32px]" />
                    <span aria-hidden="true" className="absolute left-[-10%] top-[58%] h-[14px] w-[120%] -rotate-[14deg] bg-alabaster/[0.08]" />
                    <span aria-hidden="true" className="absolute left-[46%] top-[-10%] h-[120%] w-[10px] rotate-[8deg] bg-alabaster/[0.06]" />
                    <span className="relative flex h-40 w-40 items-center justify-center">
                      <span aria-hidden="true" className="onda absolute inset-0 rounded-full border border-gold-400/60" />
                      <span aria-hidden="true" className="onda absolute inset-0 rounded-full border border-gold-400/60 [animation-delay:1.2s]" />
                      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gold-500 text-imperial-900 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.7)]">
                        <MapPin className="h-8 w-8" />
                      </span>
                    </span>
                    <span className="relative mt-4 font-serif text-[1.5rem] leading-tight">{CLINIC.address.street}</span>
                    <span className="relative mt-1 text-[14px] text-alabaster/70">
                      {CLINIC.address.neighborhood}, {CLINIC.address.city} - {CLINIC.address.state}
                    </span>
                    <span className="relative mt-5 inline-flex items-center gap-2 rounded-full bg-alabaster px-4 py-2.5 text-[14px] font-semibold text-imperial-800">
                      <Navigation className="h-4 w-4 text-gold-600" />
                      Google Maps
                    </span>
                  </a>
                  {/* Computador: o mapa embutido, no tom da marca */}
                  <div className="marquise is-shown relative hidden overflow-hidden bg-linen sm:rounded-[4px] md:block">
                    <iframe
                      title="Mapa da ArtDente Clínica Odontológica em Belém - PA"
                      src={embedMapUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="mapa-marca aspect-[4/3.6] w-full border-0"
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="rise grid grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-4 md:grid-cols-1" style={{ ['--d' as string]: '160ms' }}>
            <p className="mb-1 hidden text-[15px] leading-relaxed text-charcoal/70 md:block">
              {CLINIC.address.street}
              <span className="block">
                {CLINIC.address.neighborhood}, {CLINIC.address.city} - {CLINIC.address.state}
              </span>
            </p>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press flex items-center justify-between rounded-[16px] bg-imperial-700 py-2.5 pl-5 pr-2.5 text-alabaster hover:bg-imperial-800"
            >
              <span className="text-[15px] font-semibold">Google Maps</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-imperial-900">
                <Navigation className="h-4 w-4" />
              </span>
            </a>
            <a
              href={wazeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press flex items-center justify-between rounded-[16px] bg-linen py-2.5 pl-5 pr-2.5 text-imperial-800 hover:bg-imperial-100"
            >
              <span className="text-[15px] font-semibold">Waze</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-imperial-700">
                <Navigation className="h-4 w-4" />
              </span>
            </a>
          </div>
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * Cartão de visita da clínica: frente verde com a logo em dourado, verso com os contatos.
 * Vira com um toque; ao aparecer, dá uma virada sozinho para mostrar que tem verso.
 */
function CartaoVisita() {
  const [verso, setVerso] = useState(false);
  const [mexeu, setMexeu] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const a = window.setTimeout(() => !mexeu && setVerso(true), 1800);
    const b = window.setTimeout(() => !mexeu && setVerso(false), 4200);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
    // só na primeira vez
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <button
      type="button"
      aria-pressed={verso}
      aria-label={verso ? 'Ver a frente do cartão' : 'Ver o verso do cartão'}
      onClick={() => {
        setMexeu(true);
        setVerso((v) => !v);
      }}
      className="cartao-cena mx-auto block w-full max-w-[27rem] [perspective:1400px] md:ml-auto md:mr-0"
    >
      <span className={`cartao relative block aspect-[1.6/1] w-full ${verso ? 'virado' : ''}`}>
        {/* frente: papel branco, nome em verde, detalhes em dourado */}
        <span className="cartao-face absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[14px] bg-[linear-gradient(155deg,#ffffff,#f3f4ef)] p-6 text-left text-charcoal shadow-[0_40px_60px_-30px_rgba(0,0,0,0.8)]">
          <span aria-hidden="true" className="folha pointer-events-none absolute inset-0" />
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[10px] bg-[linear-gradient(90deg,#143826,#1f5a3b)]" />
          <span aria-hidden="true" className="absolute inset-y-0 left-[10px] w-[3px] bg-[linear-gradient(180deg,#8e6d30,#d9c28f_50%,#8e6d30)]" />
          <span className="relative flex items-center gap-3 pl-2">
            <img src="/images/logo-icon.png" alt="" width={52} height={52} className="h-12 w-12" />
            <span className="leading-none">
              <span className="block font-serif text-[1.9rem] text-imperial-700">
                Art<span className="text-gold-600">Dente</span>
              </span>
              <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-700">Clínica Odontológica</span>
            </span>
          </span>
          <span className="relative flex items-end justify-between gap-3 pl-2">
            <span className="text-[13px] leading-snug text-imperial-800">
              {CLINIC.address.street}
              <span className="block text-charcoal/55">
                {CLINIC.address.neighborhood}, {CLINIC.address.city} - {CLINIC.address.state}
              </span>
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-500/60 text-gold-600">
              <RotateCw className="h-4 w-4" />
            </span>
          </span>
        </span>

        {/* verso: verde com dourado */}
        <span className="cartao-face cartao-verso absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[14px] bg-[linear-gradient(150deg,#1f5a3b,#143826_55%,#0f2a1c)] p-6 text-left text-alabaster shadow-[0_40px_60px_-30px_rgba(0,0,0,0.8),inset_0_0_0_1px_rgba(217,194,143,0.35)]">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,#8e6d30,#d9c28f_50%,#8e6d30)]" />
          <span className="space-y-1.5 text-[13px] leading-snug">
            {CLINIC.hours.map((h) => (
              <span key={h.label} className="flex justify-between gap-3 border-b border-dashed border-gold-500/25 pb-1.5">
                <span className="font-semibold text-gold-300">{h.label}</span>
                <span className="text-right text-alabaster/75">{h.time}</span>
              </span>
            ))}
          </span>
          <span className="flex items-end justify-between gap-3">
            <span className="leading-tight">
              <span className="block font-serif text-[1.4rem] text-alabaster">{CLINIC.contact.phoneDisplay}</span>
              <span className="mt-1 block break-all text-[12px] text-alabaster/60">{CLINIC.contact.email}</span>
            </span>
            <img src="/images/logo-icon.png" alt="" width={36} height={36} className="h-9 w-9 rounded-full bg-alabaster p-1" />
          </span>
        </span>
      </span>
    </button>
  );
}
