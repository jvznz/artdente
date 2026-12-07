import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TREATMENTS } from '../data/clinicData';
import { useReveal } from '../lib/useReveal';
import { Illu, Odontograma, TREATMENT_ICON } from '../components/DentalArt';

/* Textos originais do site; aqui muda só o visual. */

export function TreatmentsHubPage() {
  const topo = useReveal<HTMLElement>();
  const lista = useReveal<HTMLElement>();

  useEffect(() => {
    document.title = 'Tratamentos Odontológicos | ArtDente — Belém - PA';
  }, []);

  return (
    <>
      {/* Topo: a ficha técnica do dentista, com o odontograma desenhado em dourado */}
      <section ref={topo} className="relative overflow-hidden bg-imperial-700 text-alabaster">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_100%_0%,rgba(197,160,89,0.2),transparent_60%),radial-gradient(60%_70%_at_0%_100%,rgba(95,158,123,0.25),transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(245,246,241,0.9)_1px,transparent_1px),linear-gradient(90deg,rgba(245,246,241,0.9)_1px,transparent_1px)] [background-size:28px_28px]"
        />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-6 px-5 pb-10 pt-8 sm:px-8 md:grid-cols-12 md:items-center md:gap-10 md:pb-16 md:pt-14">
          <div className="md:col-span-5">
            <nav aria-label="Caminho" className="rise text-[13px] text-gold-300/90">
              <Link to="/" className="hover:underline">
                Início
              </Link>
              <span className="mx-2 text-alabaster/40">/</span>
              <span className="text-alabaster">Tratamentos</span>
            </nav>
            <h1 className="rise mt-4 font-serif text-[3.2rem] leading-[0.95] sm:text-6xl md:text-[5rem]" style={{ ['--d' as string]: '80ms' }}>
              Tratamentos
            </h1>
            <p className="rise mt-5 max-w-md text-[17px] leading-relaxed text-alabaster/80" style={{ ['--d' as string]: '160ms' }}>
              Escolha uma área abaixo para ver o que realizamos na clínica e agendar pelo WhatsApp.
            </p>
          </div>
          <div className="rise -mx-2 md:col-span-7 md:mx-0" style={{ ['--d' as string]: '120ms' }}>
            <Odontograma className="w-full text-alabaster/90" />
          </div>
        </div>
        <span aria-hidden="true" className="block h-[6px] bg-[linear-gradient(90deg,#8e6d30,#d9c28f_50%,#8e6d30)]" />
      </section>

      {/* Fichas dos tratamentos */}
      <section ref={lista} className="bg-alabaster">
        <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-3 px-5 py-10 sm:grid-cols-2 sm:gap-4 sm:px-8 md:py-16 lg:grid-cols-3 lg:gap-5">
          {TREATMENTS.map((item, i) => (
            <li key={item.id} className="rise" style={{ ['--d' as string]: `${(i % 3) * 70}ms` }}>
              <Link
                to={`/tratamentos/${item.slug}`}
                className="ficha group flex h-full gap-4 rounded-[10px] bg-white p-3 shadow-[0_1px_0_rgba(20,56,38,0.08),0_18px_34px_-30px_rgba(5,17,11,0.55)] transition-[transform,box-shadow] duration-500 [transition-timing-function:var(--ease-out)] hover:-translate-y-1 hover:shadow-[0_1px_0_rgba(20,56,38,0.08),0_26px_40px_-28px_rgba(5,17,11,0.6)] sm:flex-col sm:gap-0 sm:p-0"
              >
                <span className="marquise relative flex h-[5.5rem] w-[5.5rem] shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-linen text-imperial-700 transition-colors duration-500 group-hover:bg-imperial-700 group-hover:text-gold-400 sm:h-44 sm:w-full sm:rounded-b-none sm:rounded-t-[10px]">
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_55%,rgba(255,255,255,0.85),transparent_70%)] transition-opacity duration-500 group-hover:opacity-0" />
                  <Illu kind={TREATMENT_ICON[item.id]} draw className="relative h-14 w-14 sm:h-28 sm:w-28" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col py-1 pr-1 sm:p-5">
                  <span className="font-serif text-[1.25rem] leading-tight text-imperial-800 sm:text-[1.45rem]">{item.title}</span>
                  <span className="mt-1.5 text-[14px] leading-snug text-charcoal/65 sm:text-[15px]">{item.shortDescription}</span>
                  <span className="mt-auto flex items-center justify-between pt-3 sm:pt-5">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-gold-700">
                      <span className="font-serif text-[1rem] normal-case tracking-normal text-imperial-700">{item.procedures.length}</span>
                      procedimentos
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-linen text-imperial-700 transition-[transform,background-color,color] duration-500 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1 group-hover:bg-gold-500 group-hover:text-imperial-900">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
