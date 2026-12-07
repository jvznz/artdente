import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { CLINIC, TREATMENTS, buildSchedulePath, getTreatmentBySlug } from '../data/clinicData';
import { useReveal } from '../lib/useReveal';
import { Illu, ToothMark, TREATMENT_ICON } from '../components/DentalArt';
import { WhatsIcon } from '../components/WhatsIcon';

/* Textos originais do site; aqui muda só o visual. */

export function TreatmentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const treatment = getTreatmentBySlug(slug);

  useEffect(() => {
    if (treatment) {
      document.title = `${treatment.title} em Belém | ArtDente — Clínica Odontológica`;
    }
  }, [treatment]);

  if (!treatment) {
    return <Navigate to="/tratamentos" replace />;
  }

  // a chave força a página a reanimar quando se navega de um tratamento para outro
  return <Detalhe key={treatment.id} id={treatment.id} />;
}

function Detalhe({ id }: { id: string }) {
  const treatment = TREATMENTS.find((t) => t.id === id)!;
  const topo = useReveal<HTMLElement>();
  const corpo = useReveal<HTMLDivElement>();
  const outros = useReveal<HTMLElement>();
  const [aberta, setAberta] = useState(0);

  const schedulePath = buildSchedulePath(
    `Olá! Gostaria de saber mais e agendar uma avaliação sobre ${treatment.whatsappTopic} na ArtDente.`,
    treatment.title
  );
  const others = TREATMENTS.filter((t) => t.id !== treatment.id);
  const kind = TREATMENT_ICON[treatment.id];

  return (
    <article>
      {/* Topo: título e o desenho do tratamento sob a marquise */}
      <header ref={topo} className="bg-alabaster">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-7 px-5 pb-10 pt-6 sm:px-8 md:grid-cols-12 md:items-end md:gap-10 md:pb-16 md:pt-12">
          <div className="md:col-span-7 md:pb-4">
            <Link
              to="/tratamentos"
              className="rise inline-flex items-center gap-2 rounded-full bg-white py-2 pl-2.5 pr-4 text-[14px] font-semibold text-imperial-700 shadow-[0_1px_0_rgba(20,56,38,0.08)]"
            >
              <ArrowLeft className="h-4 w-4 text-gold-600" />
              Voltar para Tratamentos
            </Link>
            <h1
              className="rise mt-6 font-serif text-[2.6rem] leading-[1.02] text-imperial-800 sm:text-[3.4rem] md:text-[4rem]"
              style={{ ['--d' as string]: '80ms' }}
            >
              {treatment.title}
            </h1>
            <p className="rise mt-4 max-w-xl text-[17px] leading-relaxed text-charcoal/75 sm:text-lg" style={{ ['--d' as string]: '160ms' }}>
              {treatment.shortDescription}
            </p>
          </div>

          <div className="rise -mx-5 sm:mx-0 md:col-span-5" style={{ ['--d' as string]: '120ms' }}>
            <div className="marquise marquise-lateral relative flex h-64 items-center justify-center overflow-hidden bg-linen sm:h-72 md:h-[23rem]">
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_55%_at_55%_55%,rgba(255,255,255,0.95),transparent_72%)]" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(20,56,38,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(20,56,38,0.08)_1px,transparent_1px)] [background-size:24px_24px]"
              />
              <Illu kind={kind} draw className="relative h-44 w-44 text-imperial-700 md:h-56 md:w-56" />
            </div>
          </div>
        </div>
      </header>

      <div ref={corpo} className="border-t border-imperial-900/10 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 py-12 sm:px-8 md:grid-cols-12 md:gap-14 md:py-20">
          <div className="md:col-span-7">
            {/* Descrição com capitular */}
            <p className="rise text-[18px] leading-[1.7] text-charcoal/85 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-imperial-700">
              {treatment.description}
            </p>

            {treatment.image && (
              <figure className="rise mt-10 overflow-hidden rounded-[6px] bg-alabaster">
                <div className="marquise relative">
                  <img src={treatment.image} alt={treatment.title} loading="lazy" className="max-h-96 w-full bg-linen object-contain" />
                </div>
                {treatment.imageCaption && (
                  <figcaption className="px-4 py-3 text-[14px] text-charcoal/65">{treatment.imageCaption}</figcaption>
                )}
              </figure>
            )}

            {/* Procedimentos em forma de protocolo clínico */}
            <div className="mt-12">
              <div className="rise flex items-end justify-between gap-4 border-b border-imperial-900/10 pb-4">
                <h2 className="font-serif text-[1.8rem] leading-tight text-imperial-800 sm:text-[2.1rem]">Principais procedimentos</h2>
                <span className="font-serif text-[2.6rem] leading-none text-gold-500">{String(treatment.procedures.length).padStart(2, '0')}</span>
              </div>
              <ol className="relative mt-6">
                <span aria-hidden="true" className="absolute bottom-6 left-[19px] top-6 w-px bg-[repeating-linear-gradient(180deg,#C5A059_0_4px,transparent_4px_9px)]" />
                {treatment.procedures.map((proc, i) => (
                  <li key={proc} className="rise relative flex items-start gap-4 py-3" style={{ ['--d' as string]: `${i * 90}ms` }}>
                    <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/50 bg-white text-gold-600">
                      <ToothMark className="h-4 w-4" />
                    </span>
                    <span className="pt-2 text-[16px] leading-snug text-charcoal/85">{proc}</span>
                  </li>
                ))}
              </ol>
            </div>

            {treatment.faqs.length > 0 && (
              <div className="mt-12">
                <h2 className="rise border-b border-imperial-900/10 pb-4 font-serif text-[1.8rem] leading-tight text-imperial-800 sm:text-[2.1rem]">
                  Dúvidas comuns
                </h2>
                <ul>
                  {treatment.faqs.map((faq, i) => {
                    const isOpen = aberta === i;
                    return (
                      <li key={faq.question} className="rise border-b border-imperial-900/10">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setAberta(isOpen ? -1 : i)}
                          className="group flex w-full items-start gap-4 py-5 text-left"
                        >
                          <span className={`flex-1 text-[17px] font-semibold leading-snug ${isOpen ? 'text-imperial-800' : 'text-charcoal/85'}`}>
                            {faq.question}
                          </span>
                          <span
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-[transform,background-color] duration-300 [transition-timing-function:var(--ease-out)] ${
                              isOpen ? 'rotate-45 bg-gold-500 text-imperial-900' : 'bg-linen text-imperial-700'
                            }`}
                          >
                            <Plus className="h-4 w-4" />
                          </span>
                        </button>
                        <div className="fold" data-open={isOpen}>
                          <div>
                            <p className="max-w-[62ch] pb-6 pr-12 text-[16px] leading-relaxed text-charcoal/75">{faq.answer}</p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          {/* Chamada para agendar: fixa ao lado no computador */}
          <aside className="md:col-span-5">
            <div className="rise relative overflow-hidden rounded-[10px] bg-imperial-700 p-6 text-alabaster sm:p-7 md:sticky md:top-28">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-3 bg-[linear-gradient(180deg,#2a6b47,#1f5a3b)]" />
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 -right-10 h-52 w-52 text-alabaster opacity-[0.07]">
                <Illu kind={kind} className="h-full w-full" />
              </span>
              <p className="relative mt-2 font-serif text-[1.55rem] leading-snug">
                Quer agendar uma avaliação de {treatment.title.toLowerCase()}?
              </p>
              <p className="relative mt-3 text-[15px] leading-relaxed text-alabaster/75">
                Atendemos no Guamá, Belém ({CLINIC.address.street}) de segunda a sábado.
              </p>
              <Link
                to={schedulePath}
                className="press relative mt-6 flex items-center justify-between gap-4 rounded-[18px] bg-alabaster py-2.5 pl-5 pr-2.5 text-imperial-800 hover:bg-white"
              >
                <span className="text-[15px] font-semibold leading-tight">
                  Falar no WhatsApp
                  <span className="block text-[13px] font-medium text-charcoal/60">{CLINIC.contact.phoneDisplay}</span>
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-500 text-imperial-900">
                  <WhatsIcon className="h-5 w-5" />
                </span>
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Outros tratamentos */}
      <section ref={outros} className="border-t border-imperial-900/10 bg-alabaster">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <p className="rise font-serif text-[1.6rem] text-imperial-800">Outros tratamentos</p>
          <ul
            data-lenis-prevent-horizontal
            className="no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0"
          >
            {others.map((item) => (
              <li key={item.id} className="w-[44%] shrink-0 snap-start sm:w-[30%] md:w-auto">
                <Link
                  to={`/tratamentos/${item.slug}`}
                  className="group flex h-full flex-col gap-3 rounded-[10px] bg-white p-4 shadow-[0_1px_0_rgba(20,56,38,0.08)] transition-transform duration-500 [transition-timing-function:var(--ease-out)] hover:-translate-y-1"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-linen text-imperial-700 transition-colors duration-500 group-hover:bg-imperial-700 group-hover:text-gold-400">
                    <Illu kind={TREATMENT_ICON[item.id]} className="h-8 w-8" />
                  </span>
                  <span className="text-[15px] font-semibold leading-snug text-imperial-800">{item.title}</span>
                  <ArrowRight className="mt-auto h-4 w-4 text-gold-600 transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
