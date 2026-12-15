import { Link } from 'react-router-dom';
import { CLINIC } from '../data/clinicData';
import { InstaIcon } from './InstaIcon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-imperial-900/10 bg-linen/70 pb-24 pt-12 text-charcoal md:pb-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/images/logo-icon.png"
                alt="ArtDente"
                className="h-9 w-9 object-contain"
              />
              <p className="font-serif text-2xl font-bold text-imperial-800">
                Art<span className="text-gold-600">Dente</span>
              </p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
              Odontologia completa no Guamá, Belém - PA. {CLINIC.address.street}.
            </p>
            <p className="mt-2 text-xs text-charcoal/55">CNPJ {CLINIC.cnpj}</p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
              Horários
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-charcoal/80">
              {CLINIC.hours.map((h) => (
                <li key={h.label}>
                  <span className="font-semibold text-imperial-800">{h.label}:</span> {h.time}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
              Fale com a clínica
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-charcoal/80">
              <li>
                <a
                  href={`tel:+${CLINIC.contact.whatsappNumber}`}
                  className="font-semibold text-imperial-800 hover:text-gold-700 hover:underline"
                >
                  {CLINIC.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC.contact.email}`}
                  className="break-all hover:text-imperial-800 hover:underline"
                >
                  {CLINIC.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={CLINIC.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 font-semibold text-imperial-800 hover:text-gold-700 hover:underline"
                >
                  <InstaIcon className="h-4 w-4 text-gold-600" />
                  {CLINIC.contact.instagramHandle}
                </a>
              </li>
              <li className="flex flex-wrap gap-4 pt-2 text-xs font-medium text-imperial-800/80">
                <Link to="/tratamentos" className="hover:text-gold-700 hover:underline">
                  Tratamentos
                </Link>
                <Link to="/equipe" className="hover:text-gold-700 hover:underline">
                  Equipe
                </Link>
                <Link to="/contato" className="hover:text-gold-700 hover:underline">
                  Como chegar
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-imperial-900/10 pt-5 text-xs text-charcoal/55 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} ArtDente Clínica Odontológica. Atendimento com hora marcada no Guamá, Belém (PA).
          </span>
          <span className="flex flex-wrap gap-x-5 gap-y-1 self-start sm:self-auto">
            <Link
              to="/politica-de-privacidade"
              className="py-2 font-semibold text-imperial-800 underline decoration-gold-500/60 underline-offset-4 hover:text-gold-700"
            >
              Política de Privacidade
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('artdente-open-consent'))}
              className="py-2 font-semibold text-imperial-800 underline decoration-gold-500/60 underline-offset-4 hover:text-gold-700"
            >
              Preferências de cookies
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
