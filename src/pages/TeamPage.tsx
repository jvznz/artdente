import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { TEAM, buildSchedulePath } from '../data/clinicData';
import { useReveal } from '../lib/useReveal';
import { Illu, ToothMark, type IlluKind } from '../components/DentalArt';
import { WhatsIcon } from '../components/WhatsIcon';

/* Textos originais do site; aqui muda só o visual. */

/** Cada especialidade aponta para o desenho e a página do tratamento correspondente. */
const ESPECIALIDADE: Record<string, { kind: IlluKind; slug: string }> = {
  'Clínica Geral': { kind: 'limpeza', slug: 'limpeza-e-clinica-geral' },
  Limpeza: { kind: 'limpeza', slug: 'limpeza-e-clinica-geral' },
  Prevenção: { kind: 'limpeza', slug: 'limpeza-e-clinica-geral' },
  Restaurações: { kind: 'restauracao', slug: 'restauracoes' },
  Clareamento: { kind: 'clareamento', slug: 'clareamento-e-estetica' },
  Prótese: { kind: 'protese', slug: 'proteses-implantes-e-bruxismo' },
  'Endodontia (Canal)': { kind: 'canal', slug: 'endodontia-canal' },
  'Cirurgia Oral': { kind: 'cirurgia', slug: 'cirurgia-oral-e-sisos' },
  Odontopediatria: { kind: 'crianca', slug: 'odontopediatria' },
  'Atendimento Infantil': { kind: 'crianca', slug: 'odontopediatria' },
};

export function TeamPage() {
  const topo = useReveal<HTMLElement>();
  const lista = useReveal<HTMLElement>();

  useEffect(() => {
    document.title = 'Equipe | ArtDente — Clínica Odontológica em Belém - PA';
  }, []);

  return (
    <>
      {/* Topo: a lista do corpo clínico e, ao fundo, a bandeja clínica em traço técnico */}
      <section ref={topo} className="relative overflow-hidden bg-imperial-700 text-alabaster">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_0%_0%,rgba(197,160,89,0.18),transparent_60%),radial-gradient(60%_70%_at_100%_100%,rgba(95,158,123,0.25),transparent_60%)]"
        />
        <BandejaTecnica className="rise pointer-events-none absolute -right-24 top-4 w-[22rem] text-alabaster sm:-right-12 md:-left-28 md:bottom-[-8rem] md:right-auto md:top-auto md:w-[36rem]" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-9 px-5 pb-12 pt-8 sm:px-8 md:grid-cols-12 md:items-center md:gap-12 md:pb-16 md:pt-14">
          <div className="md:col-span-6">
            <nav aria-label="Caminho" className="rise text-[13px] text-gold-300/90">
              <Link to="/" className="hover:underline">
                Início
              </Link>
              <span className="mx-2 text-alabaster/40">/</span>
              <span className="text-alabaster">Equipe</span>
            </nav>
            <h1 className="rise mt-4 font-serif text-[3.2rem] leading-[0.95] sm:text-6xl md:text-[4.8rem]" style={{ ['--d' as string]: '80ms' }}>
              Nossa Equipe
            </h1>
            <p className="rise mt-5 max-w-md text-[17px] leading-relaxed text-alabaster/80" style={{ ['--d' as string]: '160ms' }}>
              Cirurgiões-dentistas e odontopediatra responsáveis pelo atendimento na ArtDente em Belém.
            </p>
          </div>

          <div className="md:col-span-6">
            <ul className="border-b border-alabaster/15">
              {TEAM.map((d, i) => (
                <li key={d.id} className="rise linha-tec equipe-linha relative" style={{ ['--d' as string]: `${160 + i * 110}ms` }}>
                  <a href={`#${d.id}`} className="group -mx-3 flex items-center gap-4 rounded-[14px] px-3 py-4 transition-colors duration-300 hover:bg-alabaster/[0.06] md:py-5">
                    <Golinha />
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-[1.3rem] leading-tight text-alabaster transition-colors duration-300 group-hover:text-gold-200 sm:text-[1.5rem]">
                        {d.name}
                      </span>
                      <span className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-[12px] font-semibold">
                        <span className="uppercase tracking-[0.14em] text-gold-400">{d.role}</span>
                        <span className="tabular-nums text-alabaster/55">{d.cro}</span>
                      </span>
                      <span className="mt-1.5 block text-[13px] leading-snug text-alabaster/60">{d.specialties.join(', ')}</span>
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-500/40 text-gold-300 transition-[transform,background-color,color] duration-300 group-hover:translate-y-0.5 group-hover:bg-gold-500 group-hover:text-imperial-900">
                      <ArrowDown className="h-4 w-4" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <span aria-hidden="true" className="block h-[6px] bg-[linear-gradient(90deg,#8e6d30,#d9c28f_50%,#8e6d30)]" />
      </section>

      {/* Cada dentista: o jaleco bordado e o que atende */}
      <section ref={lista} className="bg-alabaster">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-20">
          {TEAM.map((dentist, i) => {
            const schedulePath = buildSchedulePath(
              `Olá! Gostaria de agendar uma consulta com ${dentist.name} na ArtDente.`,
              `Consulta com ${dentist.name}`
            );
            const invertido = i % 2 === 1;

            return (
              <article
                key={dentist.id}
                id={dentist.id}
                className="grid scroll-mt-24 grid-cols-1 gap-6 border-b border-imperial-900/10 py-10 first:pt-0 last:border-0 md:grid-cols-12 md:items-center md:gap-14 md:py-16"
              >
                <div className={`rise -mx-5 sm:mx-0 md:col-span-6 ${invertido ? 'md:order-2' : ''}`}>
                  <JalecoGrande nome={dentist.name} cro={dentist.cro} foto={dentist.photo} />
                </div>

                <div className={`md:col-span-6 ${invertido ? 'md:order-1' : ''}`}>
                  <p className="rise text-[13px] font-semibold uppercase tracking-[0.16em] text-gold-700">{dentist.role}</p>
                  <h2 className="rise mt-2 font-serif text-[2.3rem] leading-[1.02] text-imperial-800 sm:text-[2.8rem]" style={{ ['--d' as string]: '60ms' }}>
                    {dentist.name}
                  </h2>
                  <p className="rise mt-3 inline-flex items-center gap-2 rounded-md bg-white px-2.5 py-1.5 text-[13px] font-semibold tabular-nums text-imperial-700 shadow-[0_1px_0_rgba(20,56,38,0.08)]" style={{ ['--d' as string]: '100ms' }}>
                    <ToothMark className="h-3.5 w-3.5 text-gold-600" />
                    {dentist.cro}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {dentist.specialties.map((spec, k) => {
                      const ref = ESPECIALIDADE[spec];
                      const conteudo = (
                        <>
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linen text-imperial-700 transition-colors duration-300 group-hover:bg-imperial-700 group-hover:text-gold-400">
                            {ref ? <Illu kind={ref.kind} className="h-7 w-7" /> : <ToothMark className="h-4 w-4" />}
                          </span>
                          <span className="flex-1 text-[15px] font-semibold text-imperial-800">{spec}</span>
                          {ref && <ArrowRight className="h-4 w-4 shrink-0 text-gold-600 transition-transform duration-300 group-hover:translate-x-0.5" />}
                        </>
                      );
                      return (
                        <li key={spec} className="rise" style={{ ['--d' as string]: `${140 + k * 60}ms` }}>
                          {ref ? (
                            <Link to={`/tratamentos/${ref.slug}`} className="group flex items-center gap-3 rounded-[12px] bg-white p-2 pr-3 shadow-[0_1px_0_rgba(20,56,38,0.08)]">
                              {conteudo}
                            </Link>
                          ) : (
                            <span className="group flex items-center gap-3 rounded-[12px] bg-white p-2 pr-3 shadow-[0_1px_0_rgba(20,56,38,0.08)]">{conteudo}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>

                  <Link
                    to={schedulePath}
                    className="press rise mt-7 flex items-center justify-between gap-4 rounded-[18px] bg-imperial-700 py-2.5 pl-5 pr-2.5 text-alabaster hover:bg-imperial-800 sm:inline-flex sm:min-w-[18rem]"
                    style={{ ['--d' as string]: '260ms' }}
                  >
                    <span className="text-[16px] font-semibold">Agendar consulta</span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-500 text-imperial-900">
                      <WhatsIcon className="h-5 w-5" />
                    </span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

/**
 * O jaleco inteiro, de ombro a ombro, com o nome bordado no peito.
 * Se a clínica um dia mandar a foto da dentista, ela entra no lugar do desenho.
 */
function JalecoGrande({ nome, cro, foto }: { nome: string; cro: string; foto?: string }) {
  if (foto) {
    return (
      <figure className="marquise relative overflow-hidden">
        <img src={foto} alt={nome} loading="lazy" decoding="async" className="aspect-[4/4.6] w-full object-cover object-top" />
      </figure>
    );
  }

  return (
    <div className="marquise relative aspect-[4/3.3] overflow-hidden bg-linen [container-type:inline-size] sm:rounded-[6px]">
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_30%,rgba(255,255,255,0.95),transparent_75%)]" />
      <svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMax meet" aria-hidden="true" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="tecido" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#E6E8E2" />
            <stop offset="0.18" stopColor="#FFFFFF" />
            <stop offset="0.82" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#E3E6DF" />
          </linearGradient>
          <pattern id="sarja" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="transparent" />
            <rect width="2" height="6" fill="rgba(20,56,38,0.022)" />
          </pattern>
        </defs>
        {/* corpo e ombros */}
        <path d="M28 330 V178 C28 128 62 104 118 92 L160 82 H240 L282 92 C338 104 372 128 372 178 V330 Z" fill="url(#tecido)" stroke="#D9DCD5" strokeWidth="1.5" />
        <path d="M28 330 V178 C28 128 62 104 118 92 L160 82 H240 L282 92 C338 104 372 128 372 178 V330 Z" fill="url(#sarja)" />
        {/* pijama cirúrgico verde por baixo */}
        <path d="M158 82 H242 L200 170 Z" fill="#1F5A3B" />
        <path d="M176 82 H224 L200 128 Z" fill="#143826" />
        <path d="M150 74 C172 62 228 62 250 74 L242 82 H158 Z" fill="#F2F3EF" stroke="#D9DCD5" strokeWidth="1.2" />
        {/* lapelas */}
        <path d="M158 82 L200 170 L184 222 L122 110 Z" fill="#F5F6F2" stroke="#D3D6CF" strokeWidth="1.3" />
        <path d="M242 82 L200 170 L216 222 L278 110 Z" fill="#F5F6F2" stroke="#D3D6CF" strokeWidth="1.3" />
        <path d="M150 96 L192 180 M250 96 L208 180" stroke="#C9CDC5" strokeWidth="1" strokeDasharray="3 3" fill="none" />
        <path d="M184 222 L200 170 L216 222" stroke="rgba(5,17,11,0.1)" strokeWidth="7" fill="none" />
        {/* abotoamento */}
        <path d="M200 222 V330" stroke="#D6D9D2" strokeWidth="1.5" />
        <circle cx="200" cy="248" r="4.5" fill="#EEF0EB" stroke="#C9CDC5" />
        <circle cx="200" cy="296" r="4.5" fill="#EEF0EB" stroke="#C9CDC5" />
        {/* bolso com caneta */}
        <path d="M70 246 H142 V312 H70 Z" fill="none" stroke="#CDD1C9" strokeWidth="1.3" strokeDasharray="4 3" />
        <g className="caneta">
          <rect x="94" y="214" width="7" height="46" rx="3.5" fill="#C5A059" />
          <rect x="96" y="214" width="2" height="30" rx="1" fill="#F1E3BE" opacity="0.7" />
          <rect x="112" y="222" width="6" height="38" rx="3" fill="#143826" />
        </g>
      </svg>

      {/* bordado no peito, que aparece como se estivesse sendo costurado */}
      <div className="bordado-entra absolute right-[9%] top-[60%] w-[36%] text-right">
        <img src="/images/logo-icon.png" alt="" width={48} height={48} loading="lazy" className="ml-auto h-[7cqw] w-[7cqw]" />
        <p className="bordado mt-[1cqw] font-serif text-[4.4cqw] leading-[1.08] text-imperial-600">{nome}</p>
        <p className="bordado mt-[0.8cqw] text-[2.7cqw] font-semibold tabular-nums text-gold-700">{cro}</p>
      </div>
    </div>
  );
}

/** A golinha do jaleco, no lugar de foto ou de iniciais. */
function Golinha() {
  return (
    <span className="golinha relative flex h-14 w-14 shrink-0 items-end justify-center overflow-hidden rounded-full pt-2 bg-[radial-gradient(circle_at_50%_30%,#ffffff,#e9ece5)] shadow-[0_0_0_3px_rgba(197,160,89,0.35)] transition-shadow duration-300 group-hover:shadow-[0_0_0_3px_rgba(197,160,89,0.9)]">
      <svg viewBox="9 11 38 29" aria-hidden="true" className="h-full w-full">
        <path d="M4 40V30C4 22 10 18 18 16L23 14h10l5 2c8 2 14 6 14 14v10Z" fill="#fff" stroke="#D3D6CF" strokeWidth="0.8" />
        <path d="M22.5 14h11L28 26Z" fill="#1F5A3B" />
        <path d="M18 14h4.5L28 26l-2.6 7L15.5 18Z" fill="#F2F3EF" stroke="#CFD3CB" strokeWidth="0.7" />
        <path d="M38 14h-4.5L28 26l2.6 7 9.9-15Z" fill="#F2F3EF" stroke="#CFD3CB" strokeWidth="0.7" />
        <rect x="35" y="30" width="1.6" height="7" rx="0.8" fill="#C5A059" />
      </svg>
    </span>
  );
}

/**
 * Bandeja clínica em traço técnico: espelho, sonda e pinça com as cotas de medida.
 * Fica bem apagada, no canto: dá personalidade sem disputar com os nomes.
 */
function BandejaTecnica({ className = '' }: { className?: string }) {
  const f = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const ouro = { ...f, stroke: '#C5A059' };
  const d = (ms: number) => ({ className: 'illu-draw', pathLength: 1, style: { animationDelay: `${ms}ms` } });
  return (
    <svg viewBox="0 0 220 130" aria-hidden="true" className={className}>
      <g opacity="0.22" transform="rotate(-9 110 65)">
        {/* bandeja */}
        <rect {...d(0)} x="12" y="22" width="196" height="88" rx="12" {...f} strokeWidth={0.7} />
        <rect {...d(200)} x="19" y="29" width="182" height="74" rx="8" {...f} strokeWidth={0.45} strokeDasharray="1.5 2" />
        {/* espelho clínico */}
        <circle {...d(400)} cx="38" cy="47" r="8" {...f} strokeWidth={0.7} />
        <circle {...d(450)} cx="38" cy="47" r="5.6" {...ouro} strokeWidth={0.5} />
        <path {...d(500)} d="M46 47h14M60 45.6h120v2.8H60Z" {...f} strokeWidth={0.6} />
        <path {...d(650)} d="M80 45.6v2.8M86 45.6v2.8M92 45.6v2.8M98 45.6v2.8M104 45.6v2.8" {...f} strokeWidth={0.35} />
        {/* sonda exploradora */}
        <path {...d(700)} d="M62 66.6h104v2.8H62Z" {...f} strokeWidth={0.6} />
        <path {...d(800)} d="M62 68c-10 0-17-1-21-6-2-2.5-1.5-5 .5-6" {...ouro} strokeWidth={0.6} />
        <path {...d(850)} d="M166 68c8 0 12 2 14 6" {...ouro} strokeWidth={0.6} />
        <path {...d(900)} d="M120 66.6v2.8M126 66.6v2.8M132 66.6v2.8M138 66.6v2.8" {...f} strokeWidth={0.35} />
        {/* pinça clínica */}
        <path {...d(1000)} d="M178 86L66 83.5c-8-.2-13 .8-18 3.5M178 90L66 92.5c-8 .2-13-.8-18-3.5" {...f} strokeWidth={0.6} />
        <path {...d(1100)} d="M178 86v4" {...f} strokeWidth={0.6} />
        {/* cotas */}
        <path {...d(1250)} d="M60 14h120M60 11v6M180 11v6M120 12v4" {...ouro} strokeWidth={0.45} />
        <path {...d(1350)} d="M60 17v26M180 17v26" {...f} strokeWidth={0.3} strokeDasharray="1 1.6" />
        <path {...d(1450)} d="M216 29v74M213 29h6M213 103h6" {...ouro} strokeWidth={0.45} />
        <circle cx="38" cy="47" r="0.9" fill="#C5A059" />
        <path {...d(1550)} d="M38 47L22 8H6" {...ouro} strokeWidth={0.4} />
      </g>
    </svg>
  );
}
