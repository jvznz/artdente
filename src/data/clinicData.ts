/**
 * Dados oficiais da ArtDente — Clínica Odontológica.
 * Edite aqui para atualizar textos, horários, equipe ou tratamentos em todo o site.
 */

export const CLINIC = {
  brandName: 'ArtDente',
  fullName: 'ArtDente — Clínica Odontológica',
  cnpj: '68.774.623/0001-55',
  contact: {
    phoneDisplay: '(91) 98532-8181',
    whatsappNumber: '5591985328181',
    email: 'artdenteodontologia@hotmail.com',
    instagramHandle: '@artdentebelem',
    instagramUrl: 'https://www.instagram.com/artdentebelem/',
  },
  address: {
    street: 'Av. José Bonifácio, 2095',
    neighborhood: 'Guamá',
    city: 'Belém',
    state: 'PA',
    zipCode: '66065-112',
    full: 'Av. José Bonifácio, 2095 — Guamá, Belém - PA, CEP 66065-112',
    mapsQuery: 'Av. José Bonifácio, 2095, Guamá, Belém - PA, 66065-112',
  },
  hours: [
    { label: 'Segunda a Sexta', time: '08:00 às 12:00 e 14:00 às 18:00' },
    { label: 'Sábado', time: '08:00 às 12:00' },
    { label: 'Domingo e Feriados', time: 'Fechado' },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildSchedulePath(message: string, topic?: string): string {
  const params = new URLSearchParams();
  if (topic) params.set('assunto', topic);
  if (message) params.set('mensagem', message);
  return `/contato?${params.toString()}#agendar`;
}

export interface TreatmentItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  procedures: string[];
  faqs: { question: string; answer: string }[];
  image?: string;
  imageCaption?: string;
  whatsappTopic: string;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'limpeza',
    slug: 'limpeza-e-clinica-geral',
    title: 'Limpeza e Clínica Geral',
    shortDescription: 'Limpeza profissional (profilaxia), remoção de tártaro e check-up de rotina.',
    description:
      'A limpeza periódica remove placa bacteriana, manchas superficiais e tártaro acumulado, prevenindo cáries, sangramento na gengiva e mau hálito. Na consulta de rotina também avaliamos todos os dentes e orientamos o melhor cuidado para o seu dia a dia.',
    procedures: [
      'Limpeza profissional (profilaxia) e polimento',
      'Raspagem para remoção de tártaro',
      'Tratamento de gengivite (saúde da gengiva)',
      'Avaliação clínica completa de rotina',
    ],
    faqs: [
      {
        question: 'De quanto em quanto tempo devo fazer limpeza?',
        answer:
          'Em geral, a cada 6 meses para manter dentes e gengivas saudáveis e evitar problemas maiores.',
      },
      {
        question: 'Minha gengiva sangra ao escovar, isso é normal?',
        answer:
          'Não. Costuma ser sinal de inflamação gengival (gengivite), que melhora rapidamente após limpeza profissional e orientação correta.',
      },
    ],
    whatsappTopic: 'Limpeza e Avaliação',
  },
  {
    id: 'restauracoes',
    slug: 'restauracoes',
    title: 'Restaurações',
    shortDescription: 'Tratamento de cáries, dentes quebrados e troca de restaurações antigas.',
    description:
      'Realizamos restaurações em resina na cor natural do dente para tratar cáries, recuperar dentes lascados ou quebrados e substituir restaurações antigas desgastadas ou escurecidas.',
    procedures: [
      'Restauração em resina composta na cor do dente',
      'Tratamento de cáries simples e profundas',
      'Reparo de dentes lascados ou fraturados',
      'Troca de restaurações antigas ou infiltradas',
    ],
    faqs: [
      {
        question: 'A restauração em resina fica da cor do meu dente?',
        answer:
          'Sim. Selecionamos o tom mais próximo ao seu dente natural para que o reparo fique discreto e confortável na mastigação.',
      },
    ],
    whatsappTopic: 'Restauração Dental',
  },
  {
    id: 'clareamento',
    slug: 'clareamento-e-estetica',
    title: 'Clareamento e Estética Dental',
    shortDescription: 'Clareamento supervisionado, facetas em resina e harmonia do sorriso.',
    description:
      'Oferecemos clareamento dental supervisionado com controle de sensibilidade, fechamento de pequenos espaços entre os dentes e facetas, sempre preservando a saúde e a aparência natural do sorriso.',
    procedures: [
      'Clareamento dental em consultório e supervisionado',
      'Fechamento de espaços (diastemas)',
      'Facetas em resina ou porcelana',
      'Acabamento e polimento estético',
    ],
    faqs: [
      {
        question: 'Clareamento enfraquece os dentes?',
        answer:
          'Não, desde que seja feito com produtos adequados e acompanhamento do cirurgião-dentista.',
      },
      {
        question: 'Tenho sensibilidade, posso clarear?',
        answer:
          'Sim. Avaliamos antes a causa da sensibilidade e ajustamos o protocolo para manter o conforto.',
      },
    ],
    whatsappTopic: 'Clareamento ou Estética Dental',
  },
  {
    id: 'ortodontia',
    slug: 'ortodontia',
    title: 'Ortodontia (Aparelho)',
    shortDescription: 'Aparelho ortodôntico fixo, estético e manutenção mensal para jovens e adultos.',
    description:
      'Tratamento ortodôntico para alinhar os dentes e corrigir o encaixe da mordida. Dentes bem posicionados melhoram a estética do sorriso, facilitam a higiene diária e evitam desgastes.',
    procedures: [
      'Aparelho ortodôntico fixo metálico e estético',
      'Aparelho autoligado',
      'Manutenção ortodôntica mensal',
      'Contenção após o término do tratamento',
    ],
    faqs: [
      {
        question: 'Adultos também podem usar aparelho?',
        answer:
          'Sim. Não existe idade limite, desde que os dentes e a gengiva estejam saudáveis na avaliação.',
      },
    ],
    whatsappTopic: 'Ortodontia / Aparelho',
  },
  {
    id: 'endodontia',
    slug: 'endodontia-canal',
    title: 'Tratamento de Canal (Endodontia)',
    shortDescription: 'Alívio da dor de dente e tratamento para preservar o dente natural.',
    description:
      'O tratamento de canal remove a inflamação ou infecção interna do dente, elimina a dor e permite manter o seu dente natural na boca em vez de precisar extrair.',
    procedures: [
      'Tratamento de canal em dentes anteriores, pré-molares e molares',
      'Retratamento de canal',
      'Atendimento para alívio de dor de dente aguda',
    ],
    faqs: [
      {
        question: 'Estou com dor de dente forte, consigo atendimento rápido?',
        answer:
          'Chame nossa recepção no WhatsApp informando que está com dor aguda para verificarmos o encaixe mais próximo.',
      },
    ],
    whatsappTopic: 'Tratamento de Canal ou Dor de Dente',
  },
  {
    id: 'odontopediatria',
    slug: 'odontopediatria',
    title: 'Odontopediatria (Atendimento Infantil)',
    shortDescription: 'Cuidado odontológico dedicado para bebês, crianças e adolescentes.',
    description:
      'Atendimento especializado com a Dra. Ana Rita (Odontopediatra), focado em criar uma experiência tranquila e positiva desde cedo — com prevenção de cáries, aplicação de flúor, acompanhamento da troca dos dentes e orientação aos pais.',
    procedures: [
      'Primeira consulta e acompanhamento infantil',
      'Limpeza, aplicação de flúor e selantes preventivos',
      'Tratamento de cáries em dentes de leite',
      'Acompanhamento da troca dentária e mordida',
    ],
    faqs: [
      {
        question: 'A partir de que idade devo levar meu filho ao dentista?',
        answer:
          'Desde o nascimento dos primeiros dentinhos. Consultas preventivas evitam cáries e ajudam a criança a se sentir segura no consultório.',
      },
    ],
    whatsappTopic: 'Odontopediatria (Atendimento Infantil)',
  },
  {
    id: 'raio-x-documentacao',
    slug: 'raio-x-e-documentacao',
    title: 'Raio-X e Documentação Ortodôntica',
    shortDescription: 'Radiografias odontológicas e documentação completa para iniciar seu tratamento.',
    description:
      'Realizamos exames radiográficos e orientação de documentação ortodôntica para diagnósticos precisos antes de iniciar aparelho, tratamento de canal, extração de siso ou reabilitações.',
    procedures: [
      'Raio-X periapical e radiografias odontológicas',
      'Documentação ortodôntica para planejamento de aparelho',
      'Avaliação radiográfica para canal, sisos e implantes',
    ],
    faqs: [
      {
        question: 'Preciso já ter a documentação pronta para a primeira consulta?',
        answer:
          'Não. Você pode agendar sua avaliação normalmente e nossa equipe orienta exatamente quais exames são necessários para o seu caso.',
      },
    ],
    whatsappTopic: 'Raio-X ou Documentação Ortodôntica',
  },
  {
    id: 'cirurgia',
    slug: 'cirurgia-oral-e-sisos',
    title: 'Cirurgia Oral e Sisos',
    shortDescription: 'Extração de sisos simples ou inclusos e pequenas cirurgias orais.',
    description:
      'Realizamos extrações de dentes do siso, remoção de raízes residuais e pequenas cirurgias orais com avaliação prévia por radiografia e orientações completas para uma recuperação tranquila.',
    procedures: [
      'Extração de siso superior e inferior (normal ou incluso)',
      'Remoção de raízes residuais',
      'Pequenas cirurgias orais e frenectomia',
    ],
    faqs: [
      {
        question: 'Preciso levar radiografia para tirar o siso?',
        answer:
          'Se já tiver uma radiografia recente, pode trazer. Caso não tenha, avaliamos na consulta e orientamos o exame.',
      },
    ],
    whatsappTopic: 'Extração de Siso / Cirurgia Oral',
  },
  {
    id: 'proteses-implantes',
    slug: 'proteses-implantes-e-bruxismo',
    title: 'Próteses, Implantes e Bruxismo',
    shortDescription: 'Coroas, próteses fixas ou removíveis, implantes e placas de bruxismo.',
    description:
      'Também realizamos reabilitações com próteses fixas e removíveis (incluindo coroas em zircônia), implantes dentários, protocolo e placas sob medida para proteção contra bruxismo e dores na ATM.',
    procedures: [
      'Implantes dentários e prótese protocolo',
      'Coroas em zircônia, próteses fixas, removíveis e totais',
      'Placas sob medida para bruxismo (acrílico, acetato ou silicone)',
    ],
    faqs: [
      {
        question: 'Como saber qual prótese ou placa é indicada para mim?',
        answer:
          'Na consulta de avaliação analisamos sua mordida e apresentamos as opções mais confortáveis e seguras para o seu caso.',
      },
    ],
    image: '/images/coroa-zirconia.jpg',
    imageCaption: 'Exemplo de coroa em zircônia livre de metal.',
    whatsappTopic: 'Prótese, Implante ou Placa de Bruxismo',
  },
];

export function getTreatmentBySlug(slug: string | undefined): TreatmentItem | undefined {
  if (!slug) return undefined;
  return TREATMENTS.find((t) => t.slug === slug);
}

export interface DentistProfile {
  id: string;
  name: string;
  initials: string;
  role: string;
  cro: string;
  specialties: string[];
  photo?: string;
}

export const TEAM: DentistProfile[] = [
  {
    id: 'dra-juliany',
    name: 'Dra. Juliany Souza',
    initials: 'JS',
    role: 'Cirurgiã-Dentista',
    cro: 'CRO-PA 14815',
    specialties: ['Clínica Geral', 'Restaurações', 'Clareamento', 'Prótese'],
    photo: '/images/equipe/dra-juliany.jpg',
  },
  {
    id: 'dra-vitoria',
    name: 'Dra. Vitória Bajluk',
    initials: 'VB',
    role: 'Cirurgiã-Dentista',
    cro: 'CRO-PA 14782',
    specialties: ['Clínica Geral', 'Endodontia (Canal)', 'Cirurgia Oral'],
    photo: '/images/equipe/dra-vitoria.jpg',
  },
  {
    id: 'dr-lucas',
    name: 'Dr. Lucas Mateus de Almeida Amorim',
    initials: 'LA',
    role: 'Cirurgião-Dentista',
    cro: 'CRO-PA 14507',
    specialties: ['Clínica Geral', 'Limpeza', 'Restaurações'],
    photo: '/images/equipe/dr-lucas.jpg',
  },
  {
    id: 'dra-anarita',
    name: 'Dra. Ana Rita',
    initials: 'AR',
    role: 'Odontopediatra',
    cro: 'CRO-PA 11834',
    specialties: ['Odontopediatria', 'Atendimento Infantil', 'Prevenção'],
  },
];
