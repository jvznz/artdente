import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CLINIC } from '../data/clinicData';

const ATUALIZADO = '10 de dezembro de 2026';

const SECOES: { titulo: string; corpo: React.ReactNode }[] = [
  {
    titulo: 'Quem cuida dos seus dados',
    corpo: (
      <p>
        A controladora dos dados tratados neste site é a ArtDente Clínica Odontológica, CNPJ {CLINIC.cnpj}, com sede na{' '}
        {CLINIC.address.street}, {CLINIC.address.neighborhood}, {CLINIC.address.city} - {CLINIC.address.state}, CEP {CLINIC.address.zipCode}. Para qualquer assunto sobre seus dados, o contato é o e-mail{' '}
        <a className="font-semibold text-imperial-800 underline decoration-gold-500/60 underline-offset-4" href={`mailto:${CLINIC.contact.email}`}>
          {CLINIC.contact.email}
        </a>{' '}
        ou o WhatsApp {CLINIC.contact.phoneDisplay}.
      </p>
    ),
  },
  {
    titulo: 'O que coletamos e para quê',
    corpo: (
      <>
        <p>O site não tem cadastro, login nem formulário. Os dados que passam por ele são poucos:</p>
        <ul>
          <li>
            <strong>Mensagem no WhatsApp.</strong> Ao tocar em um botão de agendar, você abre uma conversa com a
            clínica. O que você escrever (nome, telefone, dúvida, queixa) chega para a recepção para que possamos
            responder e marcar sua avaliação. A conversa acontece dentro do WhatsApp e segue as regras dele.
          </li>
          <li>
            <strong>Dados de navegação, só se você aceitar os cookies.</strong> Páginas visitadas, tipo de aparelho,
            origem do acesso (por exemplo, um anúncio) e cliques em WhatsApp, telefone e e-mail. Usamos isso para
            saber se o site funciona e se nossos anúncios trazem pacientes.
          </li>
          <li>
            <strong>Sua escolha sobre cookies.</strong> Guardamos no seu aparelho apenas se você aceitou ou recusou,
            para não perguntar de novo a cada visita.
          </li>
        </ul>
        <p>
          Não pedimos nem coletamos pelo site documentos, dados de saúde, histórico clínico ou dados de pagamento.
          Informações de saúde só entram no seu prontuário quando você é atendido na clínica.
        </p>
      </>
    ),
  },
  {
    titulo: 'Base legal',
    corpo: (
      <p>
        Tratamos a sua mensagem de WhatsApp para atender ao pedido que você mesmo fez (execução de procedimentos
        preliminares a um contrato, art. 7º, V, da LGPD). Os cookies de medição e de anúncios só são ativados com o seu
        consentimento (art. 7º, I), que você pode retirar a qualquer momento.
      </p>
    ),
  },
  {
    titulo: 'Cookies e ferramentas de terceiros',
    corpo: (
      <>
        <p>
          Os cookies de medição e anúncios ficam desligados até você escolher. Se aceitar, usamos o Google Tag Manager
          para carregar as ferramentas de medição e de anúncios do Google (como Google Analytics e Google Ads). O Google
          recebe dados técnicos da sua navegação e pode tratá-los em outros países, conforme as políticas dele.
        </p>
        <p>
          Mesmo sem cookies, o site carrega as fontes do Google Fonts e, na página de contato, um mapa do
          OpenStreetMap. Esses serviços recebem o endereço IP do seu aparelho para entregar o conteúdo.
        </p>
        <p>
          Para mudar a escolha, use o link “Preferências de cookies” no rodapé de qualquer página. Você também pode
          apagar os dados de navegação nas configurações do seu navegador.
        </p>
      </>
    ),
  },
  {
    titulo: 'Com quem compartilhamos',
    corpo: (
      <p>
        Não vendemos seus dados. Eles passam apenas pelos serviços necessários para o site funcionar: WhatsApp (Meta),
        para a conversa; Google, para as ferramentas de medição e anúncios, se você consentir; e a Netlify, que hospeda
        o site. Também podemos compartilhar dados quando a lei ou uma autoridade exigir.
      </p>
    ),
  },
  {
    titulo: 'Por quanto tempo guardamos',
    corpo: (
      <p>
        Conversas de WhatsApp ficam pelo tempo necessário para o atendimento e para cumprir obrigações legais da
        clínica. Os dados de medição seguem os prazos de retenção configurados nas ferramentas do Google. A sua escolha
        sobre cookies fica no seu aparelho até você apagá-la ou mudá-la.
      </p>
    ),
  },
  {
    titulo: 'Seus direitos',
    corpo: (
      <>
        <p>Pela LGPD (art. 18), você pode pedir à clínica, a qualquer momento:</p>
        <ul>
          <li>confirmação de que tratamos seus dados e acesso a eles;</li>
          <li>correção de dados incompletos ou desatualizados;</li>
          <li>anonimização, bloqueio ou eliminação de dados desnecessários;</li>
          <li>informação sobre com quem compartilhamos seus dados;</li>
          <li>retirada do consentimento, sem prejuízo ao seu atendimento.</li>
        </ul>
        <p>
          Basta escrever para {CLINIC.contact.email}. Se achar que sua solicitação não foi atendida, você pode
          recorrer à Autoridade Nacional de Proteção de Dados (ANPD).
        </p>
      </>
    ),
  },
  {
    titulo: 'Mudanças nesta política',
    corpo: (
      <p>
        Se algo mudar na forma como o site trata dados, esta página será atualizada e a data abaixo, corrigida.
      </p>
    ),
  },
];

export function PrivacyPage() {
  useEffect(() => {
    document.title = 'Política de Privacidade | ArtDente, Guamá, Belém - PA';
  }, []);

  return (
    <>
      <section className="border-b-2 border-gold-500/40 bg-imperial-800 py-12 text-alabaster md:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-300">Seus dados</p>
          <h1 className="mt-3 font-serif text-[2.1rem] leading-[1.1] md:text-5xl">Política de Privacidade</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-alabaster/75">
            Explicamos aqui, sem juridiquês, o que acontece com os seus dados quando você usa o site da ArtDente.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="space-y-9">
            {SECOES.map((s, i) => (
              <article key={s.titulo}>
                <h2 className="font-serif text-[1.45rem] leading-snug text-imperial-800">
                  <span className="mr-2 text-gold-600">{String.fromCharCode(65 + i)}.</span>
                  {s.titulo}
                </h2>
                <div className="mt-3 space-y-3 text-[16px] leading-[1.7] text-charcoal/85 [&_li]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
                  {s.corpo}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-imperial-900/10 pt-5 text-sm text-charcoal/60">
            <span>Última atualização: {ATUALIZADO}.</span>
            <Link to="/" className="font-semibold text-imperial-800 underline decoration-gold-500/60 underline-offset-4">
              Voltar ao início
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
