import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC, buildWhatsAppUrl } from '../data/clinicData';
import { track } from '../lib/tracking';

const DEFAULT_MESSAGE = 'Olá! Gostaria de agendar uma consulta na ArtDente.';

export function SchedulePage() {
  const [searchParams] = useSearchParams();
  const customMessage = searchParams.get('msg');
  const topic = searchParams.get('assunto');

  const finalMessage = customMessage || DEFAULT_MESSAGE;
  const whatsappUrl = buildWhatsAppUrl(finalMessage);

  // Redirecionamento automático suave apenas quando o paciente clicou em um botão de agendamento
  const shouldAutoRedirect = Boolean(customMessage);
  const [countdown, setCountdown] = useState<number>(shouldAutoRedirect ? 2 : 0);
  const [redirected, setRedirected] = useState(false);

  useEffect(() => {
    document.title = 'Agendamento | ArtDente — Clínica Odontológica em Belém - PA';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!shouldAutoRedirect) return;

    if (countdown <= 0) {
      setRedirected(true);
      track('whatsapp_redirect', { click_location: 'agendamento', page_path: '/agendamento', topic: topic || undefined });
      // dá um instante para o GTM enviar o evento antes de sair da página
      window.setTimeout(() => {
        window.location.href = whatsappUrl;
      }, 150);
      return;
    }

    const timer = window.setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [countdown, shouldAutoRedirect, whatsappUrl]);

  return (
    <>
      <section className="border-b-2 border-gold-500/40 bg-imperial-800 py-10 text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <nav aria-label="Caminho" className="mb-3 text-xs text-gold-300/85">
            <Link to="/" className="hover:underline">
              Início
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Agendamento</span>
          </nav>
          <h1 className="text-3xl font-bold tracking-tight">Agendamento pelo WhatsApp</h1>
          <p className="mt-2 text-sm text-imperial-100/85 sm:text-base">
            Atendimento rápido direto com a recepção da {CLINIC.brandName} no Guamá, Belém.
          </p>
        </div>
      </section>

      <section className="bg-alabaster py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-2xl border border-imperial-700/15 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-imperial-50 text-imperial-700 ring-4 ring-gold-500/20">
                <CheckCircle2 className="h-9 w-9 text-imperial-700" />
              </div>

              <h2 className="mt-5 text-2xl font-bold text-imperial-800">
                Tudo pronto para o seu agendamento!
              </h2>

              {topic && (
                <span className="mt-3 inline-flex items-center rounded-full bg-imperial-50 px-3.5 py-1 text-xs font-semibold text-imperial-800">
                  Assunto: {topic}
                </span>
              )}

              <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
                {shouldAutoRedirect && !redirected ? (
                  <>
                    Estamos abrindo o WhatsApp da clínica automaticamente em{' '}
                    <strong className="text-imperial-700">
                      {countdown} {countdown === 1 ? 'segundo' : 'segundos'}
                    </strong>
                    . Se preferir, clique no botão abaixo agora mesmo.
                  </>
                ) : (
                  <>
                    Clique no botão abaixo para falar diretamente com a nossa recepção no WhatsApp e
                    escolher o melhor dia e horário para sua consulta.
                  </>
                )}
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-imperial-700 px-6 py-4 text-base font-semibold text-gold-50 shadow-sm transition-colors hover:bg-imperial-800 sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 text-gold-400" />
                Abrir WhatsApp agora ({CLINIC.contact.phoneDisplay})
              </a>

              <p className="mt-3 text-xs text-slate-500">
                Resposta rápida em horário comercial · Sem compromisso
              </p>
            </div>

            {/* Informações úteis da clínica */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 text-sm text-slate-700 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-imperial-700" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Telefone / WhatsApp
                  </p>
                  <p className="mt-0.5 font-medium text-slate-900">{CLINIC.contact.phoneDisplay}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-imperial-700" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Horários
                  </p>
                  <p className="mt-0.5 text-xs text-slate-700">
                    Seg a Sex: 08h–12h e 14h–18h
                    <br />
                    Sábado: 08h–12h
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-imperial-700" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Endereço
                  </p>
                  <p className="mt-0.5 text-xs text-slate-700">
                    {CLINIC.address.street}
                    <br />
                    {CLINIC.address.neighborhood}, {CLINIC.address.city} - {CLINIC.address.state}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-center border-t border-slate-100 pt-5">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-imperial-700 hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                Voltar para o site da ArtDente
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
