import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Navigation, Phone, Plus, ShieldCheck } from 'lucide-react';
import { CLINIC, TEAM, buildWhatsAppUrl } from '../data/clinicData';
import { SCHEDULE, belemNow, fmtHour, getOpenStatus } from '../lib/clinicHours';
import { useReveal } from '../lib/useReveal';
import { WhatsIcon } from '../components/WhatsIcon';
import { InstaIcon } from '../components/InstaIcon';
import { Illu, ToothMark, TOOTH, type IlluKind } from '../components/DentalArt';

/* Conteúdo original do site (textos do desenvolvedor), sem alteração. */
interface ShowcaseTreatment {
  id: string;
  tabLabel: string;
  title: string;
  slug: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  bullets: string[];
  ctaLabel: string;
  whatsappTopic: string;
}

const SHOWCASE_TREATMENTS: ShowcaseTreatment[] = [
  {
    id: 'limpeza-restauracao',
    tabLabel: 'Limpeza e Restauração',
    title: 'Limpeza, Prevenção e Restaurações',
    slug: 'limpeza-e-clinica-geral',
    subtitle:
      'Cuidado essencial do dia a dia para manter dentes fortes, gengiva saudável e tratar cáries ou dentes lascados com discrição.',
    image: '/images/consultorio-artdente.jpg',
    imageAlt: 'Consultório odontológico equipado na ArtDente',
    bullets: [
      'Limpeza profissional (profilaxia) e remoção de tártaro',
      'Restaurações em resina na cor natural do dente',
      'Tratamento de gengivite e check-up preventivo',
    ],
    ctaLabel: 'Quero agendar limpeza ou restauração',
    whatsappTopic: 'Limpeza ou Restauração Dental',
  },
  {
    id: 'ortodontia-raiox',
    tabLabel: 'Ortodontia e Raio-X',
    title: 'Ortodontia, Raio-X e Documentação',
    slug: 'ortodontia',
    subtitle:
      'Alinhamento dentário e correção da mordida para jovens e adultos, com exames de raio-X e documentação ortodôntica.',
    image: '/images/fachada-artdente.jpg',
    imageAlt: 'Fachada oficial da ArtDente Clínica Odontológica no Guamá',
    bullets: [
      'Aparelho fixo metálico, estético e autoligado',
      'Raio-X odontológico e documentação ortodôntica',
      'Manutenção mensal e contenção pós-tratamento',
    ],
    ctaLabel: 'Quero avaliar aparelho ou documentação',
    whatsappTopic: 'Ortodontia, Raio-X ou Documentação Ortodôntica',
  },
  {
    id: 'clareamento',
    tabLabel: 'Clareamento',
    title: 'Clareamento e Estética Dental',
    slug: 'clareamento-e-estetica',
    subtitle:
      'Para quem busca dentes mais claros e harmônicos, preservando a estrutura e a naturalidade do sorriso.',
    image: '/images/proteses/inlay-onlay.jpg',
    imageAlt: 'Reconstrução estética dental preservando a estrutura do dente',
    bullets: [
      'Clareamento supervisionado com controle de sensibilidade',
      'Fechamento de espaços e troca de restaurações escurecidas',
      'Facetas em resina ou porcelana com acabamento natural',
    ],
    ctaLabel: 'Quero avaliar clareamento dental',
    whatsappTopic: 'Clareamento ou Estética Dental',
  },
  {
    id: 'endodontia',
    tabLabel: 'Canal (Endodontia)',
    title: 'Tratamento de Canal e Urgências',
    slug: 'endodontia-canal',
    subtitle:
      'Alívio da dor de dente e tratamento cuidadoso para remover a inflamação e preservar o seu dente natural.',
    image: '/images/consultorio-artdente.jpg',
    imageAlt: 'Consultório odontológico equipado na ArtDente',
    bullets: [
      'Tratamento e retratamento de canal com conforto anestésico',
      'Atendimento ágil para dor de dente aguda',
      'Planejamento da restauração definitiva após o canal',
    ],
    ctaLabel: 'Quero agendar avaliação de canal',
    whatsappTopic: 'Tratamento de Canal ou Dor de Dente',
  },
  {
    id: 'odontopediatria',
    tabLabel: 'Odontopediatria',
    title: 'Odontopediatria (Atendimento Infantil)',
    slug: 'odontopediatria',
    subtitle:
      'Atendimento dedicado para bebês, crianças e adolescentes com a Dra. Ana Rita, nossa odontopediatra.',
    image: '/images/fachada-artdente.jpg',
    imageAlt: 'ArtDente Clínica Odontológica no Guamá',
    bullets: [
      'Primeira consulta acolhedora e prevenção de cáries',
      'Limpeza infantil, aplicação de flúor e selantes',
      'Acompanhamento da troca dos dentes e orientação aos pais',
    ],
    ctaLabel: 'Quero agendar consulta infantil',
    whatsappTopic: 'Odontopediatria (Atendimento Infantil)',
  },
];

const QUICK_SHORTCUTS = [
  {
    title: 'Limpeza e Restaurações',
    description: 'Profilaxia, tártaro, gengiva e tratamento de cáries',
    thumb: '/images/consultorio-artdente.jpg',
    slug: 'limpeza-e-clinica-geral',
  },
  {
    title: 'Ortodontia e Raio-X',
    description: 'Aparelho, documentação ortodôntica e radiografias',
    thumb: '/images/fachada-artdente.jpg',
    slug: 'ortodontia',
  },
  {
    title: 'Clareamento e Canal',
    description: 'Estética dental, clareamento e alívio de dor de dente',
    thumb: '/images/proteses/inlay-onlay.jpg',
    slug: 'clareamento-e-estetica',
  },
];

interface FaqItem {
  question: string;
  answer: string;
  quote?: string;
}

const FIRST_VISIT_FAQS: FaqItem[] = [
  {
    question: 'Tenho medo de dentista. Vai doer?',
    answer:
      'A clínica foi pensada para quem já teve experiência ruim. O atendimento é sem pressa, com anestesia cuidadosa e tudo explicado com calma antes de cada etapa.',
    quote: 'Aqui você encontra escuta, respeito ao seu ritmo e clareza em cada passo.',
  },
  {
    question: 'Fico sem dente enquanto a prótese ou coroa fica pronta?',
    answer:
      'Não. Quando há etapa laboratorial, colocamos um dente provisório bem adaptado para você manter o conforto e a tranquilidade até a peça definitiva.',
  },
  {
    question: 'Quem vai cuidar do meu tratamento?',
    answer:
      'Você é atendido diretamente pela nossa equipe de cirurgiãs-dentistas registradas no CRO-PA (Dra. Juliany Souza e Dra. Vitória Bajluk), com acompanhamento próximo do início ao fim.',
  },
  {
    question: 'Vou ter que ir a vários lugares diferentes?',
    answer:
      'Reunimos as principais especialidades no mesmo endereço no Guamá: clínica geral, limpeza, implantes, próteses em zircônia, ortodontia, tratamento de canal, sisos e estética.',
  },
  {
    question: 'Estou com dor de dente. Consigo encaixe rápido?',
    answer:
      'Sim. Ao chamar no WhatsApp, informe que está com dor aguda para a recepção verificar o horário mais próximo disponível.',
  },
  {
    question: 'Como funciona o planejamento e o orçamento?',
    answer:
      'Primeiro realizamos a avaliação clínica para entender a sua necessidade real. Depois apresentamos um plano de tratamento transparente, organizado por etapas e prioridades, para você decidir com calma.',
  },
];


/* Ícone desenhado para cada tratamento (curto, sem palavras), ligado pelo id do conteúdo. */
const ICON_BY_ID: Record<string, IlluKind> = {
  'limpeza-restauracao': 'limpeza',
  'ortodontia-raiox': 'aparelho',
  clareamento: 'clareamento',
  endodontia: 'canal',
  odontopediatria: 'crianca',
};

const SHORTCUT_ICON: Record<string, IlluKind> = {
  'limpeza-e-clinica-geral': 'limpeza',
  ortodontia: 'aparelho',
  'clareamento-e-estetica': 'clareamento',
};

const MSG_GERAL = 'Olá! Vim pelo site da ArtDente e gostaria de agendar minha avaliação.';

export function HomePage() {
  useEffect(() => {
    document.title = 'ArtDente | Clínica Odontológica no Guamá, Belém (PA)';
  }, []);

  return (
    <div className="overflow-x-clip bg-alabaster text-charcoal">
      <Hero />
      <Tratamentos />
      <ComoFunciona />
      <PorQue />
      <Duvidas />
      <ComoChegar />
      <Fechamento />
    </div>
  );
}

/* ============================================================================
   1. Hero
   A foto não fica "colada": no celular ela sangra de borda a borda logo abaixo do
   título; no computador ocupa a lateral inteira até a borda da tela, sob a marquise
   verde, que projeta sombra sobre a parede como na fachada real.
   ============================================================================ */

function Hero() {
  const ref = useReveal<HTMLElement>(0.05);
  const [status, setStatus] = useState(() => getOpenStatus());

  useEffect(() => {
    const t = window.setInterval(() => setStatus(getOpenStatus()), 60_000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <section ref={ref} className="relative md:min-h-[680px] lg:min-h-[720px]">
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 px-5 pb-14 pt-6 sm:px-8 md:grid-cols-12 md:pb-20 md:pt-14">
        <div className="md:col-span-6 md:pr-6">
          <p className="rise flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-charcoal/70">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-charcoal shadow-[0_1px_0_rgba(20,56,38,0.08)]">
              <span className={`h-2 w-2 rounded-full ${status.open ? 'bg-letreiro' : 'bg-gold-500'}`} />
              {status.text}
            </span>
            <span>
              {CLINIC.address.neighborhood}, {CLINIC.address.city} - {CLINIC.address.state}
            </span>
          </p>

          <h1
            className="rise mt-5 font-serif text-[2.7rem] leading-[1.02] text-imperial-800 sm:text-6xl md:text-[3.6rem] lg:text-[4.3rem]"
            style={{ ['--d' as string]: '80ms' }}
          >
            Cuidado odontológico <span className="block text-imperial-600">planejado para você<span className="text-gold-500">.</span></span>
          </h1>

          {/* Celular: a fachada sangra de borda a borda, com o botão encaixado na base */}
          <div className="rise relative -mx-5 mt-6 sm:-mx-8 md:hidden" style={{ ['--d' as string]: '140ms' }}>
            <FachadaFoto className="h-[clamp(320px,50svh,440px)]" lateral />
            <a
              href="#como-chegar"
              className="absolute right-4 top-7 z-10 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-[13px] font-semibold text-imperial-800 shadow-[0_8px_20px_-10px_rgba(5,17,11,0.6)]"
            >
              <MapPin className="h-3.5 w-3.5 text-gold-600" />
              {CLINIC.address.street}
            </a>
          </div>
          <div className="rise relative z-10 -mt-9 md:hidden" style={{ ['--d' as string]: '220ms' }}>
            <a
              href={buildWhatsAppUrl(MSG_GERAL)}
              target="_blank"
              rel="noopener noreferrer"
              className="press flex items-center justify-between gap-4 rounded-[20px] bg-imperial-700 py-2.5 pl-5 pr-2.5 text-alabaster shadow-[0_20px_36px_-18px_rgba(5,17,11,0.85)] active:bg-imperial-800"
            >
              <span className="leading-tight">
                <span className="block text-[17px] font-semibold">Agendar minha avaliação</span>
                <span className="mt-0.5 block text-[13px] text-gold-200/80">Atendimento pelo WhatsApp</span>
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500 text-imperial-900">
                <WhatsIcon className="h-6 w-6" />
              </span>
            </a>
          </div>

          <p
            className="rise mt-7 max-w-[32rem] text-[17px] leading-relaxed text-charcoal/80 sm:text-lg md:mt-6"
            style={{ ['--d' as string]: '160ms' }}
          >
            Implantes, próteses em zircônia, estética dental, ortodontia e clínica geral com
            planejamento claro e atendimento acolhedor no Guamá, Belém.
          </p>

          <div className="rise mt-7 hidden flex-col gap-2 md:flex md:items-start" style={{ ['--d' as string]: '240ms' }}>
            <a
              href={buildWhatsAppUrl(MSG_GERAL)}
              target="_blank"
              rel="noopener noreferrer"
              className="press group flex items-center justify-between gap-5 rounded-[20px] bg-imperial-700 py-2.5 pl-5 pr-2.5 text-alabaster hover:bg-imperial-800 sm:justify-start"
            >
              <span className="leading-tight">
                <span className="block whitespace-nowrap text-[17px] font-semibold">Agendar minha avaliação</span>
                <span className="mt-0.5 block text-[13px] text-gold-200/80">Atendimento pelo WhatsApp</span>
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500 text-imperial-900 transition-transform duration-300 [transition-timing-function:var(--ease-out)] group-hover:rotate-[-8deg]">
                <WhatsIcon className="h-6 w-6" />
              </span>
            </a>
            <a
              href="#como-chegar"
              className="group inline-flex items-center justify-center gap-2 py-3 text-[15px] font-semibold text-imperial-700 sm:justify-start sm:pl-1"
            >
              <MapPin className="h-4 w-4 text-gold-600" />
              <span className="border-b border-imperial-700/25 transition-colors group-hover:border-gold-500">
                {CLINIC.address.street}, {CLINIC.address.neighborhood}
              </span>
            </a>
          </div>

          {/* Atalhos rápidos (conteúdo original), agora com o desenho de cada tratamento */}
          <ul data-lenis-prevent-horizontal className="rise no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 md:hidden" style={{ ['--d' as string]: '260ms' }}>
            {QUICK_SHORTCUTS.map((item) => (
              <li key={item.slug} className="w-[72%] max-w-[17rem] shrink-0 snap-start">
                <Link
                  to={`/tratamentos/${item.slug}`}
                  className="press flex h-full flex-col rounded-[18px] bg-white p-4 shadow-[0_1px_0_rgba(20,56,38,0.08),0_14px_28px_-22px_rgba(5,17,11,0.5)] active:bg-linen"
                >
                  <span className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-imperial-700 text-gold-400">
                      <Illu kind={SHORTCUT_ICON[item.slug]} className="h-8 w-8" />
                    </span>
                    <ArrowRight className="h-4 w-4 text-gold-600" />
                  </span>
                  <span className="mt-4 block text-[16px] font-semibold leading-snug text-imperial-800">{item.title}</span>
                  <span className="mt-1 block text-[14px] leading-snug text-charcoal/65">{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>

          <ul className="rise mt-9 hidden border-t border-imperial-900/10 md:block" style={{ ['--d' as string]: '320ms' }}>
            {QUICK_SHORTCUTS.map((item) => (
              <li key={item.slug} className="border-b border-imperial-900/10">
                <Link to={`/tratamentos/${item.slug}`} className="group flex items-center gap-4 py-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-imperial-700 shadow-[0_1px_0_rgba(20,56,38,0.08)] transition-colors duration-300 group-hover:bg-imperial-700 group-hover:text-gold-400">
                    <Illu kind={SHORTCUT_ICON[item.slug]} className="h-8 w-8" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[16px] font-semibold text-imperial-800">{item.title}</span>
                    <span className="block truncate text-[14px] text-charcoal/65">{item.description}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-gold-600 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>

          <p className="rise mt-4 text-[14px] leading-relaxed text-charcoal/65" style={{ ['--d' as string]: '380ms' }}>
            Também ortodontia, tratamento de canal, cirurgia de sisos, placas de bruxismo (ATM),
            harmonização e odontopediatria.{' '}
            <Link to="/tratamentos" className="font-semibold text-imperial-700 underline decoration-gold-500 decoration-2 underline-offset-4">
              Ver todos os tratamentos
            </Link>
          </p>
        </div>
      </div>

      {/* Computador: a foto ocupa a lateral até a borda da tela */}
      <div className="rise absolute inset-y-0 right-0 hidden w-[44vw] max-w-[720px] md:block" style={{ ['--d' as string]: '120ms' }}>
        <FachadaFoto className="h-full" lateral />
      </div>
    </section>
  );
}

function FachadaFoto({ className = '', lateral = false }: { className?: string; lateral?: boolean }) {
  return (
    <figure className={`marquise relative overflow-hidden ${lateral ? 'marquise-lateral' : ''} ${className}`}>
      <img
        src="/images/fachada-artdente.jpg"
        alt="Fachada da ArtDente Clínica Odontológica na Av. José Bonifácio, 2095, Guamá, Belém"
        width={1050}
        height={1400}
        fetchPriority="high"
        className="kenburns h-full w-full object-cover object-[58%_34%]"
      />
      {/* luz quente da rua vindo da esquerda, sombra da marquise em cima */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,17,11,0.38)_0%,rgba(5,17,11,0)_22%),linear-gradient(90deg,rgba(255,214,150,0.16),transparent_45%),linear-gradient(0deg,rgba(5,17,11,0.28),transparent_30%)]" />
    </figure>
  );
}

/* ============================================================================
   2. Tratamentos (conteúdo original das abas)
   Cada aba ganha um desenho próprio, feito em traço, que se desenha ao trocar.
   ============================================================================ */

function Tratamentos() {
  const [activeId, setActiveId] = useState(SHOWCASE_TREATMENTS[0].id);
  const ref = useReveal<HTMLElement>(0.12);
  const active = SHOWCASE_TREATMENTS.find((t) => t.id === activeId) ?? SHOWCASE_TREATMENTS[0];
  const idx = SHOWCASE_TREATMENTS.indexOf(active);

  return (
    <section ref={ref} className="border-t border-imperial-900/10 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="md:flex md:items-end md:justify-between md:gap-10">
          <h2 className="rise max-w-2xl font-serif text-[2.1rem] leading-[1.08] text-imperial-800 sm:text-[2.7rem]">
            Cada tratamento, feito sob medida para o seu sorriso.
          </h2>
          <p className="rise mt-3 hidden shrink-0 text-[15px] text-charcoal/55 md:block" style={{ ['--d' as string]: '80ms' }}>
            <span className="font-serif text-2xl text-imperial-700">{String(idx + 1)}</span> de {SHOWCASE_TREATMENTS.length}
          </p>
        </div>

        <TratamentosCelular />

        <div className="mt-8 hidden grid-cols-1 gap-6 md:mt-12 md:grid md:grid-cols-12 md:gap-8">
          {/* Abas: carrossel de toque no celular, lista vertical no computador */}
          <div
            role="tablist"
            aria-label="Especialidades da ArtDente"
            className="rise no-scrollbar -mx-5 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 md:col-span-4 md:mx-0 md:flex-col md:gap-1.5 md:overflow-visible md:px-0"
            style={{ ['--d' as string]: '100ms' }}
          >
            {SHOWCASE_TREATMENTS.map((tab) => {
              const on = tab.id === active.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="painel-tratamento"
                  onClick={(e) => {
                    setActiveId(tab.id);
                    e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                  }}
                  className={`group flex shrink-0 snap-center items-center gap-3 rounded-2xl py-2.5 pl-2.5 pr-4 text-left transition-[background-color,color,box-shadow] duration-300 md:w-full md:py-3 ${
                    on
                      ? 'bg-imperial-700 text-alabaster shadow-[0_14px_28px_-18px_rgba(5,17,11,0.8)]'
                      : 'bg-alabaster text-charcoal/80 hover:bg-linen'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                      on ? 'bg-imperial-800 text-gold-400' : 'bg-white text-imperial-700'
                    }`}
                  >
                    <Illu kind={ICON_BY_ID[tab.id]} className="h-7 w-7" />
                  </span>
                  <span className="whitespace-nowrap text-[15px] font-semibold">{tab.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Painel */}
          <div id="painel-tratamento" role="tabpanel" className="rise md:col-span-8" style={{ ['--d' as string]: '160ms' }}>
            <div key={active.id} className="swap grid overflow-hidden rounded-[6px] bg-alabaster md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              {/* desenho grande sob a marquise */}
              <div className="marquise relative flex min-h-[220px] items-center justify-center bg-linen md:min-h-[440px]">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_55%,rgba(255,255,255,0.9),transparent_70%)]" />
                <Illu kind={ICON_BY_ID[active.id]} draw className="relative h-36 w-36 text-imperial-700 md:h-48 md:w-48" />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <h3 className="font-serif text-[1.75rem] leading-tight text-imperial-800 sm:text-[2rem]">{active.title}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-charcoal/75">{active.subtitle}</p>
                  <ul className="mt-5 space-y-3">
                    {active.bullets.map((b, i) => (
                      <li
                        key={b}
                        className="swap flex gap-3 text-[15px] leading-snug text-charcoal/85"
                        style={{ animationDelay: `${120 + i * 60}ms` }}
                      >
                        <ToothMark className="mt-[2px] h-4 w-4 shrink-0 text-gold-600" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <a
                    href={buildWhatsAppUrl(
                      `Olá! Vim pelo site da ArtDente e gostaria de avaliar meu caso de ${active.whatsappTopic}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press flex w-full items-center justify-center gap-2.5 rounded-2xl bg-imperial-700 px-5 py-3.5 text-center text-[15px] font-semibold text-alabaster hover:bg-imperial-800"
                  >
                    <WhatsIcon className="h-5 w-5 shrink-0 text-gold-400" />
                    {active.ctaLabel}
                  </a>
                  <Link
                    to={`/tratamentos/${active.slug}`}
                    className="mt-2 flex items-center justify-center gap-1.5 py-2 text-[14px] font-semibold text-imperial-700 hover:text-gold-700"
                  >
                    Ver página completa deste tratamento
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Celular: um cartão por tratamento, de deslizar com o dedo. O desenho se faz no cartão da vez. */
function TratamentosCelular() {
  const [ativo, setAtivo] = useState(0);
  const trilho = useRef<HTMLUListElement>(null);
  const abas = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const card = el.children[0] as HTMLElement | undefined;
        if (!card) return;
        const passo = card.offsetWidth + 12;
        setAtivo(Math.max(0, Math.min(SHOWCASE_TREATMENTS.length - 1, Math.round(el.scrollLeft / passo))));
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const box = abas.current;
    const chip = box?.children[ativo] as HTMLElement | undefined;
    if (box && chip) box.scrollTo({ left: chip.offsetLeft - box.offsetWidth / 2 + chip.offsetWidth / 2, behavior: 'smooth' });
  }, [ativo]);

  const irPara = (i: number) => {
    const el = trilho.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - 20, behavior: 'smooth' });
  };

  return (
    <div className="rise mt-6 md:hidden" style={{ ['--d' as string]: '100ms' }}>
      <div ref={abas} data-lenis-prevent-horizontal className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1">
        {SHOWCASE_TREATMENTS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            onClick={() => irPara(i)}
            aria-label={`Ver ${t.tabLabel}`}
            className={`flex shrink-0 items-center gap-2 rounded-full py-2 pl-2 pr-3.5 text-[14px] font-semibold transition-colors duration-300 ${
              i === ativo ? 'bg-imperial-700 text-alabaster' : 'bg-alabaster text-charcoal/70'
            }`}
          >
            <span className={`flex h-7 w-7 items-center justify-center rounded-full ${i === ativo ? 'bg-imperial-800 text-gold-400' : 'bg-white text-imperial-700'}`}>
              <Illu kind={ICON_BY_ID[t.id]} className="h-5 w-5" />
            </span>
            {t.tabLabel}
          </button>
        ))}
      </div>

      <ul ref={trilho} data-lenis-prevent-horizontal className="no-scrollbar -mx-5 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2">
        {SHOWCASE_TREATMENTS.map((t, i) => {
          const on = i === ativo;
          return (
            <li key={t.id} className="w-[86%] shrink-0 snap-start">
              <article
                className={`flex h-full flex-col overflow-hidden rounded-[10px] bg-alabaster transition-[transform,opacity] duration-500 [transition-timing-function:var(--ease-out)] ${
                  on ? 'scale-100 opacity-100' : 'scale-[0.96] opacity-70'
                }`}
              >
                <div className="marquise is-shown relative flex h-44 items-center justify-center bg-linen">
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_55%,rgba(255,255,255,0.9),transparent_70%)]" />
                  <Illu key={on ? `${t.id}-on` : t.id} kind={ICON_BY_ID[t.id]} draw={on} className="relative h-28 w-28 text-imperial-700" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-[1.55rem] leading-tight text-imperial-800">{t.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-charcoal/75">{t.subtitle}</p>
                  <ul className="mt-4 space-y-2.5">
                    {t.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5 text-[14px] leading-snug text-charcoal/85">
                        <ToothMark className="mt-[2px] h-4 w-4 shrink-0 text-gold-600" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <a
                      href={buildWhatsAppUrl(`Olá! Vim pelo site da ArtDente e gostaria de avaliar meu caso de ${t.whatsappTopic}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={on ? 0 : -1}
                      className="press flex w-full items-center justify-center gap-2.5 rounded-2xl bg-imperial-700 px-4 py-3.5 text-center text-[15px] font-semibold text-alabaster active:bg-imperial-800"
                    >
                      <WhatsIcon className="h-5 w-5 shrink-0 text-gold-400" />
                      {t.ctaLabel}
                    </a>
                    <Link to={`/tratamentos/${t.slug}`} tabIndex={on ? 0 : -1} className="mt-1 flex items-center justify-center gap-1.5 py-2.5 text-[14px] font-semibold text-imperial-700">
                      Ver página completa
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      <div className="mt-3 flex items-center gap-3">
        <span className="font-serif text-[1.2rem] tabular-nums text-imperial-700">{ativo + 1}</span>
        <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-imperial-900/10">
          <span
            className="absolute inset-y-0 left-0 rounded-full bg-gold-500 transition-[width] duration-500 [transition-timing-function:var(--ease-out)]"
            style={{ width: `${((ativo + 1) / SHOWCASE_TREATMENTS.length) * 100}%` }}
          />
        </span>
        <span className="text-[14px] text-charcoal/55">de {SHOWCASE_TREATMENTS.length}</span>
      </div>
    </div>
  );
}

/* ============================================================================
   Desenhos dos tratamentos (traço único, mesma família)
   ============================================================================ */

/* ============================================================================
   3. Como funciona (aprovado, mantido)
   ============================================================================ */

const PASSOS = [
  {
    quando: 'Primeiro',
    titulo: 'Você chama no WhatsApp',
    texto: 'Conta o que está sentindo ou o que quer resolver. A recepção acha o horário que encaixa na sua rotina.',
  },
  {
    quando: 'Depois',
    titulo: 'Avaliação com calma',
    texto: 'A dentista examina, mostra o que encontrou e explica as opções com palavras simples. Você tira todas as dúvidas ali mesmo.',
  },
  {
    quando: 'Por fim',
    titulo: 'Plano por etapas',
    texto: 'O tratamento é organizado por prioridade, do que é urgente ao que pode esperar, para você decidir com calma e caber no seu planejamento.',
  },
];

function ComoFunciona() {
  const ref = useReveal<HTMLElement>(0.25);
  const trilha = useRef<HTMLOListElement>(null);
  const caminho = useRef<SVGPathElement>(null);
  const ponta = useRef<SVGCircleElement>(null);
  const [svg, setSvg] = useState({ d: '', h: 0 });

  // Celular: monta um caminho sinuoso passando pelos pontos de cada etapa (como a fita do computador).
  useEffect(() => {
    const ol = trilha.current;
    if (!ol) return;
    const montar = () => {
      const lis = Array.from(ol.querySelectorAll<HTMLElement>(':scope > li'));
      const ys = lis.map((li) => li.offsetTop + 18);
      const h = ol.offsetHeight;
      const X = 20;
      let d = `M 44 -28 C 44 ${ys[0] - 22}, ${X} ${ys[0] - 26}, ${X} ${ys[0]}`;
      for (let i = 0; i < ys.length - 1; i++) {
        const y0 = ys[i];
        const g = ys[i + 1] - y0;
        d += ` C 58 ${y0 + g * 0.28}, -14 ${y0 + g * 0.72}, ${X} ${ys[i + 1]}`;
      }
      const yl = ys[ys.length - 1];
      d += ` C 52 ${yl + (h - yl) * 0.45}, 6 ${yl + (h - yl) * 0.8}, 34 ${h + 10}`;
      setSvg({ d, h });
    };
    montar();
    const ro = new ResizeObserver(montar);
    ro.observe(ol);
    return () => ro.disconnect();
  }, []);

  // A fita dourada se desenha acompanhando a rolagem, com um ponto de luz na ponta.
  useEffect(() => {
    const ol = trilha.current;
    const path = caminho.current;
    if (!ol || !path || !svg.d) return;
    const mq = window.matchMedia('(max-width: 767px)');
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = path.getTotalLength();
    let raf = 0;

    const comprimentoNaAltura = (y: number) => {
      let lo = 0;
      let hi = total;
      for (let k = 0; k < 18; k++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).y < y) lo = mid;
        else hi = mid;
      }
      return lo;
    };

    const atualizar = () => {
      const nos = ol.querySelectorAll<HTMLElement>(':scope > li');
      if (!mq.matches) {
        nos.forEach((li) => li.querySelector('.trilha-no')?.classList.add('lit'));
        return;
      }
      const r = ol.getBoundingClientRect();
      const y = reduz ? svg.h + 20 : window.innerHeight * 0.62 - r.top;
      const l = y <= -28 ? 0 : comprimentoNaAltura(Math.min(y, svg.h + 10));
      path.style.strokeDashoffset = String(1 - l / total);
      const pt = path.getPointAtLength(l);
      if (ponta.current) {
        ponta.current.setAttribute('cx', String(pt.x));
        ponta.current.setAttribute('cy', String(pt.y));
        ponta.current.style.opacity = l > 2 && l < total - 2 ? '1' : '0';
      }
      nos.forEach((li) => li.querySelector('.trilha-no')?.classList.toggle('lit', li.offsetTop + 18 <= y));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(atualizar);
    };
    atualizar();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [svg]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-imperial-700 text-alabaster">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgba(197,160,89,0.18),transparent_60%),radial-gradient(50%_70%_at_0%_100%,rgba(95,158,123,0.22),transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="max-w-2xl">
          <h2 className="rise font-serif text-[2.1rem] leading-[1.08] sm:text-[2.6rem]">Como é a primeira vez aqui</h2>
          <p className="rise mt-4 text-[17px] leading-relaxed text-alabaster/75" style={{ ['--d' as string]: '80ms' }}>
            Sem surpresa no meio do caminho. Você sabe o que vai acontecer em cada etapa.
          </p>
        </div>
        <div className="relative mt-12 md:mt-16">
          <svg aria-hidden="true" viewBox="0 0 1000 120" preserveAspectRatio="none" className="absolute left-0 top-0 hidden h-[60px] w-full md:block">
            <path className="ribbon-draw" pathLength={1} d="M0 60 C 120 0, 246 120, 366 60 S 613 0, 733 60 S 940 120, 1000 60" fill="none" stroke="#C5A059" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          {/* Celular: o mesmo caminho sinuoso, na vertical, desenhado pela rolagem */}
          <svg
            aria-hidden="true"
            width="64"
            height={svg.h || 1}
            viewBox={`0 0 64 ${svg.h || 1}`}
            className="pointer-events-none absolute left-0 top-0 overflow-visible md:hidden"
          >
            <path d={svg.d} fill="none" stroke="rgba(245,246,241,0.14)" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
            <path ref={caminho} d={svg.d} pathLength={1} fill="none" stroke="#C5A059" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="1" />
            <circle ref={ponta} r="5" fill="#F1E3BE" className="trilha-ponta" style={{ opacity: 0 }} />
          </svg>
          <ol ref={trilha} className="relative grid gap-10 md:grid-cols-3">
            {PASSOS.map((p, i) => (
              <li key={p.titulo} className="rise relative pl-16 md:pl-0 md:pt-[84px]" style={{ ['--d' as string]: `${300 + i * 260}ms` }}>
                <span aria-hidden="true" className="trilha-no absolute left-[4px] top-0.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-gold-500 bg-imperial-700 md:-left-4 md:top-[14px]">
                  <span className="h-2.5 w-2.5 rounded-full bg-gold-400" />
                </span>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold-400">{p.quando}</p>
                <h3 className="mt-2 font-serif text-[1.6rem] leading-tight">{p.titulo}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-alabaster/75">{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* A frase da equipe fecha as etapas: "acompanhado de perto em todas as etapas" */}
        <figure className="rise mt-16 border-t border-gold-500/30 pt-10 md:mt-20 md:grid md:grid-cols-12 md:gap-8 md:pt-12" style={{ ['--d' as string]: '1000ms' }}>
          <span aria-hidden="true" className="block font-serif text-[5rem] leading-[0.6] text-gold-500 md:col-span-1 md:text-[6.5rem]">“</span>
          <blockquote className="mt-2 md:col-span-9 md:mt-0">
            <p className="font-serif text-[1.65rem] leading-[1.18] text-alabaster sm:text-[2rem] md:text-[2.35rem]">
              Cada paciente que entra na ArtDente é ouvido com atenção e acompanhado de perto em
              todas as etapas do tratamento.
            </p>
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3 text-[14px] text-gold-200/85 md:col-span-2 md:mt-1 md:flex-col md:items-start">
            <img src="/images/logo-icon.png" alt="" width={44} height={44} loading="lazy" className="h-11 w-11 rounded-full bg-alabaster p-1" />
            <span>
              Equipe Clínica ArtDente
              <span className="block text-alabaster/55">Guamá, Belém - PA</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ============================================================================
   4. Por que a ArtDente (conteúdo original)
   Foto grande do consultório com a citação apoiada nela; equipe em crachás.
   ============================================================================ */

function PorQue() {
  const ref = useReveal<HTMLElement>(0.12);
  return (
    <section ref={ref} className="overflow-hidden bg-alabaster">
      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 md:pt-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center md:gap-14">
          <div className="rise -mx-5 sm:mx-0 md:col-span-5" style={{ ['--d' as string]: '80ms' }}>
            <figure className="marquise relative overflow-hidden">
              <img
                src="/images/consultorio-artdente.jpg"
                alt="Consultório odontológico da ArtDente equipado para atendimento"
                width={768}
                height={1024}
                loading="lazy"
                className="kenburns h-[400px] w-full object-cover object-[45%_55%] sm:h-[480px] md:h-[520px]"
              />
            </figure>
          </div>

          <div className="md:col-span-7">
            <h2 className="rise font-serif text-[2.2rem] leading-[1.05] text-imperial-800 sm:text-[2.8rem] md:text-[3.1rem]">
              Atendimento acolhedor, sem pressa e transparente.
            </h2>
            <p className="rise mt-5 max-w-xl text-[17px] leading-relaxed text-charcoal/75 sm:text-lg" style={{ ['--d' as string]: '80ms' }}>
              Na avaliação, examinamos seu caso com calma e você já sai entendendo as possibilidades
              de tratamento indicadas para o seu sorriso.
            </p>
            <p className="rise mt-6 inline-flex items-center gap-3 rounded-2xl bg-white py-3 pl-3 pr-5 text-[15px] font-medium text-imperial-800 shadow-[0_1px_0_rgba(20,56,38,0.08)]" style={{ ['--d' as string]: '140ms' }}>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-imperial-700 text-gold-400">
                <ShieldCheck className="h-5 w-5" />
              </span>
              Biossegurança rigorosa e ambiente climatizado
            </p>
          </div>
        </div>
      </div>

      {/* Equipe: crachás pendurados no trilho, como no consultório */}
      <div className="relative mt-14 pb-16 md:mt-20 md:pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
            <p className="font-serif text-[1.6rem] leading-tight text-imperial-800 sm:text-[1.9rem]">Quem cuida de você</p>
            <Link to="/equipe" className="inline-flex shrink-0 items-center gap-1.5 py-2 text-[15px] font-semibold text-imperial-700 hover:text-gold-700">
              Conhecer a equipe completa
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <ul data-lenis-prevent-horizontal className="no-scrollbar mx-auto mt-6 flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible">
          {TEAM.map((d, i) => (
            <li
              key={d.id}
              className="rise w-[16.5rem] shrink-0 snap-center md:w-auto"
              style={{ ['--d' as string]: `${120 + i * 90}ms` }}
            >
              <Jaleco nome={d.name} cargo={d.role} cro={d.cro} especialidades={d.specialties} foto={d.photo} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


/** O peito do jaleco com o nome bordado: é assim que o dentista se identifica no consultório. */
function Jaleco({ nome, cargo, cro, especialidades, foto }: { nome: string; cargo: string; cro: string; especialidades: string[]; foto?: string }) {
  return (
    <article className="group overflow-hidden rounded-[8px] bg-white shadow-[0_1px_0_rgba(20,56,38,0.08),0_22px_40px_-30px_rgba(5,17,11,0.55)] transition-transform duration-300 [transition-timing-function:var(--ease-out)] [@media(hover:hover)]:hover:-translate-y-1">
      {foto ? (
        <div className="relative h-[15.5rem] overflow-hidden bg-linen">
          <img src={foto} alt={nome} loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:scale-[1.03]" />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-imperial-900/95 via-imperial-900/70 to-transparent" />
          <div className="absolute inset-x-4 bottom-3.5 text-alabaster">
            <p className="font-serif text-[1.2rem] leading-[1.1]">{nome}</p>
            <p className="mt-1 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-gold-300">{cargo}</p>
            <p className="text-[12.5px] font-semibold tabular-nums text-alabaster/80">{cro}</p>
          </div>
        </div>
      ) : (
      <div className="jaleco relative h-[15.5rem]">
        {/* gola em V com o pijama cirúrgico verde por baixo */}
        <svg viewBox="0 0 240 110" preserveAspectRatio="xMidYMin slice" aria-hidden="true" className="absolute inset-x-0 top-0 h-[6.5rem] w-full">
          <path d="M84 0 H156 L120 66 Z" fill="#194B31" />
          <path d="M96 0 H144 L120 44 Z" fill="#143826" />
          <path d="M58 0 H84 L120 66 L106 104 L70 36 Z" fill="#F4F5F1" stroke="#D7DAD3" strokeWidth="1.2" />
          <path d="M182 0 H156 L120 66 L134 104 L170 36 Z" fill="#F4F5F1" stroke="#D7DAD3" strokeWidth="1.2" />
          <path d="M80 6 L114 70 M160 6 L126 70" stroke="#C9CDC5" strokeWidth="1" strokeDasharray="3 3" fill="none" />
          <path d="M106 104 L120 66 L134 104" stroke="rgba(5,17,11,0.12)" strokeWidth="5" fill="none" />
        </svg>

        {/* bordado no peito */}
        <div className="absolute inset-x-5 bottom-5 text-right">
          <img src="/images/logo-icon.png" alt="" width={36} height={36} loading="lazy" className="ml-auto h-9 w-9" />
          <p className="bordado mt-1.5 font-serif text-[1.3rem] leading-[1.1] text-imperial-600">{nome}</p>
          <p className="bordado mt-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-700">{cargo}</p>
          <p className="bordado mt-0.5 text-[13px] font-semibold tabular-nums text-imperial-600/80">{cro}</p>
        </div>

        {/* bolso com a caneta */}
        <span aria-hidden="true" className="absolute bottom-0 left-5 h-12 w-16 rounded-t-[3px] border border-b-0 border-dashed border-[#cfd3cb]" />
        <span aria-hidden="true" className="absolute bottom-7 left-[2.6rem] h-9 w-[5px] rounded-full bg-[linear-gradient(180deg,#d9c28f,#8e6d30)] shadow-[1px_1px_0_rgba(5,17,11,0.15)] transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:-translate-y-1" />
      </div>
      )}
      <p className="border-t border-imperial-900/10 bg-alabaster px-5 py-3.5 text-[14px] leading-snug text-charcoal/70">
        {especialidades.join(', ')}
      </p>
    </article>
  );
}

/* ============================================================================
   5. Dúvidas (conteúdo original)
   ============================================================================ */

function Duvidas() {
  const [aberta, setAberta] = useState(0);
  const ref = useReveal<HTMLElement>(0.1);
  return (
    <section ref={ref} className="border-t border-imperial-900/10 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-16 sm:px-8 md:grid-cols-12 md:gap-12 md:py-24">
        <div className="md:col-span-4">
          <h2 className="rise font-serif text-[2.1rem] leading-[1.08] text-imperial-800 sm:text-[2.6rem]">
            As perguntas de quem vem pela primeira vez
          </h2>
          <p className="rise mt-4 text-[15px] text-charcoal/55" style={{ ['--d' as string]: '80ms' }}>
            {FIRST_VISIT_FAQS.length} respostas
          </p>
        </div>

        <div className="md:col-span-8">
          <ul>
            {FIRST_VISIT_FAQS.map((d, i) => {
              const isOpen = aberta === i;
              return (
                <li key={d.question} className="rise border-b border-imperial-900/10 first:border-t" style={{ ['--d' as string]: `${100 + i * 40}ms` }}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setAberta(isOpen ? -1 : i)} className="group flex w-full items-start gap-4 py-5 text-left">
                    <span className={`flex-1 text-[18px] font-semibold leading-snug transition-colors ${isOpen ? 'text-imperial-800' : 'text-charcoal/85 group-hover:text-imperial-700'}`}>
                      {d.question}
                    </span>
                    <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-[transform,background-color] duration-300 [transition-timing-function:var(--ease-out)] ${isOpen ? 'rotate-45 bg-gold-500 text-imperial-900' : 'bg-linen text-imperial-700'}`}>
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div className="fold" data-open={isOpen}>
                    <div>
                      <div className="max-w-[62ch] pb-6 pr-12">
                        <p className="text-[16px] leading-relaxed text-charcoal/75">{d.answer}</p>
                        {d.quote && (
                          <p className="mt-4 font-serif text-[1.1rem] leading-snug text-imperial-700">“{d.quote}”</p>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <a
            href={buildWhatsAppUrl(MSG_GERAL)}
            target="_blank"
            rel="noopener noreferrer"
            className="press group mt-8 flex items-center justify-between gap-4 rounded-[20px] bg-imperial-700 py-2.5 pl-5 pr-2.5 text-alabaster hover:bg-imperial-800 sm:inline-flex"
          >
            <span className="leading-tight">
              <span className="block text-[16px] font-semibold">Agendar minha avaliação</span>
              <span className="mt-0.5 block text-[13px] text-gold-200/80">Atendimento pelo WhatsApp com nossa equipe</span>
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-500 text-imperial-900">
              <WhatsIcon className="h-5 w-5" />
            </span>
          </a>
          <p className="mt-3 text-[14px] text-charcoal/60">
            Chame no WhatsApp e nossa recepção encontra o melhor horário para você.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   6. Como chegar (conteúdo original)
   A fachada desenhada em código: marquise verde, letreiro em relevo, porta de vidro
   com um reflexo que passa de vez em quando.
   ============================================================================ */

function ComoChegar() {
  const ref = useReveal<HTMLElement>(0.15);
  const status = getOpenStatus();
  const q = encodeURIComponent(CLINIC.address.mapsQuery);
  const maps = `https://www.google.com/maps/search/?api=1&query=${q}`;
  const waze = `https://waze.com/ul?q=${q}&navigate=yes`;

  return (
    <section id="como-chegar" ref={ref} className="border-t border-imperial-900/10 bg-alabaster">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="max-w-2xl">
          <h2 className="rise font-serif text-[2.1rem] leading-[1.08] text-imperial-800 sm:text-[2.6rem]">
            Um endereço fácil de encontrar, no Guamá.
          </h2>
          <p className="rise mt-4 text-[17px] leading-relaxed text-charcoal/75" style={{ ['--d' as string]: '80ms' }}>
            Na {CLINIC.address.street}. Antes de sair de casa, chame nossa equipe no WhatsApp para
            deixar seu horário marcado.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div className="rise -mx-5 sm:mx-0 md:col-span-7" style={{ ['--d' as string]: '120ms' }}>
            <FachadaDesenhada />
          </div>

          <div className="md:col-span-5">
            <div className="rise" style={{ ['--d' as string]: '180ms' }}>
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-700">Endereço</p>
              <p className="mt-2 font-serif text-[1.45rem] leading-snug text-imperial-800">
                {CLINIC.address.street}
                <span className="block text-[1.05rem] text-charcoal/70">
                  {CLINIC.address.neighborhood}, {CLINIC.address.city} - {CLINIC.address.state}, CEP {CLINIC.address.zipCode}
                </span>
              </p>
            </div>

            <div className="rise mt-7" style={{ ['--d' as string]: '240ms' }}>
              <ReguaHorario />
            </div>

            <div className="rise mt-7 space-y-3" style={{ ['--d' as string]: '300ms' }}>
              <a href={maps} target="_blank" rel="noopener noreferrer" className="press flex items-center justify-between rounded-2xl bg-imperial-700 py-2.5 pl-5 pr-2.5 text-alabaster hover:bg-imperial-800">
                <span className="leading-tight">
                  <span className="block text-[15px] font-semibold">Abrir no Google Maps</span>
                  <span className="mt-0.5 block text-[13px] text-gold-200/80">Traçar rota até a clínica</span>
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-imperial-900">
                  <Navigation className="h-4 w-4" />
                </span>
              </a>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[15px] font-semibold text-imperial-700">
                <a href={waze} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 hover:text-gold-700">
                  <ArrowRight className="h-4 w-4 text-gold-600" />
                  Ir pelo Waze
                </a>
                <a href={buildWhatsAppUrl(MSG_GERAL)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 hover:text-gold-700">
                  <WhatsIcon className="h-4 w-4 text-gold-600" />
                  Chamar no WhatsApp
                </a>
                <a href={`tel:+${CLINIC.contact.whatsappNumber}`} className="inline-flex items-center gap-1.5 py-2 hover:text-gold-700">
                  <Phone className="h-4 w-4 text-gold-600" />
                  {CLINIC.contact.phoneDisplay}
                </a>
                <a href={CLINIC.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 hover:text-gold-700">
                  <InstaIcon className="h-4 w-4 text-gold-600" />
                  {CLINIC.contact.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** O dia da clínica numa régua de 7h às 19h: dá para ver a pausa do almoço e a hora de agora. */
const REGUA_INI = 420;
const REGUA_FIM = 1140;
const pos = (m: number) => `${((m - REGUA_INI) / (REGUA_FIM - REGUA_INI)) * 100}%`;

export function ReguaHorario() {
  const status = getOpenStatus();
  const { day, minutes } = belemNow();
  const linhas = [
    { label: 'Segunda a sexta', dias: [1, 2, 3, 4, 5], slots: SCHEDULE[1] },
    { label: 'Sábado', dias: [6], slots: SCHEDULE[6] },
    { label: 'Domingo e feriados', dias: [0], slots: [] as [number, number][] },
  ];
  const agoraVisivel = minutes >= REGUA_INI && minutes <= REGUA_FIM;

  return (
    <div className="rounded-[8px] bg-white p-5 shadow-[0_1px_0_rgba(20,56,38,0.08),0_20px_40px_-32px_rgba(5,17,11,0.5)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-700">Horário de funcionamento</p>
        <p className="inline-flex items-center gap-2 text-[14px] font-medium text-charcoal/80">
          <span className={`h-2 w-2 rounded-full ${status.open ? 'bg-letreiro' : 'bg-gold-500'}`} />
          {status.text}
        </p>
      </div>

      <ul className="mt-5 space-y-5">
        {linhas.map((l, li) => {
          const hoje = l.dias.includes(day);
          return (
            <li key={l.label}>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                <span className={`text-[15px] ${hoje ? 'font-semibold text-imperial-800' : 'text-charcoal/75'}`}>
                  {l.label}
                  {hoje && <span className="ml-2 rounded-full bg-imperial-700 px-2 py-0.5 text-[11px] font-semibold text-gold-300">hoje</span>}
                </span>
                <span className="text-[14px] text-charcoal/60 sm:text-right">
                  {l.slots.length ? l.slots.map(([a, b]) => `${fmtHour(a)} às ${fmtHour(b)}`).join(' e ') : 'Fechado'}
                </span>
              </div>
              <div className={`relative mt-2 h-3 rounded-full ${l.slots.length ? 'bg-linen' : 'bg-[repeating-linear-gradient(135deg,#ECEEE6_0_6px,#F5F6F1_6px_12px)]'}`}>
                {l.slots.map(([a, b], si) => (
                  <span
                    key={a}
                    className={`regua-seg absolute inset-y-0 rounded-full ${hoje ? 'bg-imperial-700' : 'bg-imperial-300'}`}
                    style={{ left: pos(a), width: `calc(${pos(b)} - ${pos(a)})`, ['--d' as string]: `${300 + li * 120 + si * 80}ms` }}
                  />
                ))}
                {hoje && agoraVisivel && (
                  <span className="absolute -inset-y-1.5 w-[3px] -translate-x-1/2 rounded-full bg-gold-500 shadow-[0_0_0_3px_#fff]" style={{ left: pos(minutes) }} aria-label="Agora" />
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <div aria-hidden="true" className="relative mt-3 h-4 text-[12px] text-charcoal/45">
        {[480, 720, 840, 1080].map((m) => (
          <span key={m} className="absolute -translate-x-1/2 tabular-nums" style={{ left: pos(m) }}>
            {fmtHour(m)}
          </span>
        ))}
      </div>
    </div>
  );
}

export function FachadaDesenhada() {
  return (
    <div className="fachada relative aspect-[4/4.2] w-full overflow-hidden bg-[#cfd3cc] [container-type:inline-size] sm:aspect-[4/3.6] sm:rounded-[4px]" role="img" aria-label="Desenho da fachada da ArtDente, com marquise verde, letreiro e porta de vidro, número 2095">
      {/* céu */}
      <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,#dfe6e6_0%,#eef0ea_40%)]" />
      {/* parede de reboco */}
      <div className="absolute left-[6%] right-[6%] top-[9%] bottom-[8%]">
        {/* marquise: faixa de cima e pilar da direita, com espessura */}
        <span aria-hidden="true" className="absolute -left-[3%] -right-[0%] top-0 h-[12%] bg-[linear-gradient(180deg,#2a6b47_0%,#1f5a3b_45%,#143826_100%)] shadow-[0_10px_16px_-6px_rgba(5,17,11,0.45)]" />
        <span aria-hidden="true" className="absolute right-0 top-0 bottom-0 w-[9%] bg-[linear-gradient(90deg,#143826_0%,#1f5a3b_55%,#2a6b47_100%)] shadow-[-10px_0_16px_-8px_rgba(5,17,11,0.45)]" />
        <div className="reboco absolute left-0 right-[9%] top-[12%] bottom-0 bg-[#f1f1ec]">
          {/* letreiro em relevo */}
          <div className="absolute left-0 right-0 top-[8%] flex flex-col items-center">
            <svg viewBox="0 0 64 64" className="h-[10cqw] w-[10cqw] text-letreiro drop-shadow-[2px_3px_0_rgba(5,17,11,0.18)]" aria-hidden="true">
              <path d={TOOTH} fill="none" stroke="currentColor" strokeWidth={5} strokeLinejoin="round" />
            </svg>
            <p className="letreiro mt-1 font-serif text-[10.5cqw] leading-none">
              <span className="text-letreiro">Art</span>
              <span className="text-gold-500">Dente</span>
            </p>
            <p className="mt-1 text-[2.1cqw] font-semibold uppercase tracking-[0.28em] text-gold-600 [text-shadow:1px_1px_0_rgba(5,17,11,0.15)]">
              Clínica Odontológica
            </p>
          </div>
          {/* número, discreto como na parede real */}
          <span className="absolute right-[5%] top-[56%] font-serif text-[3cqw] tracking-wide text-[#8d948f] [text-shadow:1px_1px_0_#fff,-1px_-1px_0_rgba(5,17,11,0.12)]">
            2095
          </span>
          {/* porta de vidro */}
          <div className="vidro absolute bottom-0 left-[4%] right-[22%] top-[52%] overflow-hidden border-[3px] border-b-0 border-[#9aa19c] bg-[linear-gradient(180deg,#2d3a35_0%,#3f4d47_55%,#56625c_100%)]">
            <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[#9aa19c]" />
            <span aria-hidden="true" className="absolute inset-y-0 left-1/4 w-[2px] bg-[#9aa19c]/70" />
            <span aria-hidden="true" className="absolute inset-y-0 left-3/4 w-[2px] bg-[#9aa19c]/70" />
            <span aria-hidden="true" className="absolute left-[46%] top-[38%] h-[26%] w-[3px] rounded bg-[#d6dad7]" />
            <span aria-hidden="true" className="absolute left-[53%] top-[38%] h-[26%] w-[3px] rounded bg-[#d6dad7]" />
            {/* luz de dentro da recepção */}
            <span aria-hidden="true" className="absolute inset-x-[10%] top-[10%] h-[3px] bg-white/60 blur-[1px]" />
            <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_50%_at_60%_70%,rgba(255,232,190,0.22),transparent_70%)]" />
            <span aria-hidden="true" className="reflexo absolute -inset-y-4 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          </div>
        </div>
      </div>
      {/* calçada */}
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[8%] bg-[linear-gradient(180deg,#b9bdb6,#a7aba4)]" />
    </div>
  );
}

/* ============================================================================
   7. Fechamento (conteúdo original + cartão de consulta, sem o selo)
   ============================================================================ */

function Fechamento() {
  const ref = useReveal<HTMLElement>(0.3);
  const linhas = [
    ['Paciente', 'Você'],
    ['Motivo', 'Avaliação'],
    ['Dia e horário', 'Pelo WhatsApp'],
    ['Onde', CLINIC.address.street],
  ];

  return (
    <section ref={ref} className="relative overflow-hidden border-t border-imperial-900/10 bg-linen">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5 md:order-2">
          <h2 className="rise font-serif text-[2.1rem] leading-[1.08] text-imperial-800 sm:text-[2.6rem]">
            Seu novo sorriso começa com uma conversa.
          </h2>
          <p className="rise mt-4 text-[17px] leading-relaxed text-charcoal/75" style={{ ['--d' as string]: '80ms' }}>
            Envie uma mensagem para a equipe da ArtDente e agende sua avaliação no Guamá.
          </p>
          <a
            href={buildWhatsAppUrl(MSG_GERAL)}
            target="_blank"
            rel="noopener noreferrer"
            className="press rise group mt-7 flex items-center justify-between gap-5 rounded-[20px] bg-imperial-700 py-2.5 pl-5 pr-2.5 text-alabaster hover:bg-imperial-800 sm:inline-flex"
            style={{ ['--d' as string]: '140ms' }}
          >
            <span className="leading-tight">
              <span className="block text-[17px] font-semibold">Agendar minha avaliação</span>
              <span className="mt-0.5 block text-[13px] text-gold-200/80">Atendimento pelo WhatsApp</span>
            </span>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500 text-imperial-900">
              <WhatsIcon className="h-6 w-6" />
            </span>
          </a>
        </div>

        <div className="md:col-span-7 md:order-1">
          <div className="rise relative mx-auto flex max-w-[34rem] rounded-[10px] bg-white shadow-[0_2px_0_rgba(20,56,38,0.06),0_30px_60px_-30px_rgba(5,17,11,0.45)] -rotate-1 md:-rotate-2" style={{ ['--d' as string]: '120ms' }}>
            <div className="flex w-[4.5rem] shrink-0 flex-col items-center justify-between rounded-l-[10px] bg-imperial-700 py-5 sm:w-24">
              <img src="/images/logo-icon.png" alt="" width={48} height={48} loading="lazy" className="h-10 w-10 sm:h-12 sm:w-12" />
              <span className="rotate-180 font-serif text-[13px] tracking-wide text-gold-300 [writing-mode:vertical-rl]">Cartão de consulta</span>
            </div>
            <div aria-hidden="true" className="perforado w-3 shrink-0" />
            <div className="min-w-0 flex-1 py-5 pl-3 pr-5 sm:py-6 sm:pr-7">
              <p className="font-serif text-[1.35rem] text-imperial-700">
                Art<span className="text-gold-600">Dente</span>
              </p>
              <dl className="mt-3">
                {linhas.map(([k, v]) => (
                  <div key={k} className="border-b border-imperial-900/15 py-2.5">
                    <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal/50">{k}</dt>
                    <dd className="mt-0.5 text-[16px] text-imperial-800">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
