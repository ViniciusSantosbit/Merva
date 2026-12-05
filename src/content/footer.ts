import { solucoes } from '@/content/solucoes';

export const footerContent = {
  eyebrow: 'MAIS SOBRE A MERVA',
  title: 'Cada hora no manual é tempo, demanda e dinheiro que o escritório não recupera.',
  description: 'Conheça a MERVA e converse sobre o que a sua equipe pode deixar de fazer à mão.',
  cards: [
    {
      id: 'sobre',
      imageUrl: '/footer/quem-e-a-merva.webp',
      title: 'Quem é a MERVA?',
      description:
        'Automação sob medida e IA para escritórios de contabilidade. Nascemos da dor de ver equipes presas em trabalho manual e repetitivo enquanto os prazos apertam.',
    },
    {
      id: 'dor',
      imageUrl: '/solucoes/prazos.webp',
      title: 'Retrabalho não aparece na fatura, mas pesa nela.',
      description:
        'Dado digitado várias vezes, nota conferida uma a uma e prazo em planilha consomem horas que não viram entrega nem faturamento.',
    },
    {
      id: 'entrega',
      imageUrl: '/faq/por-que-agora.webp',
      title: 'E depois da entrega?',
      description:
        'Quando a automação entra em uso, a rotina não pode voltar ao manual. Seguimos ao lado do escritório: dúvidas e incidentes atendidos, correções, atualizações e novas automações sob demanda.',
    },
    {
      id: 'contato',
      imageUrl: null,
      title: 'Entre em contato',
      description:
        'Conte o que consome tempo na rotina do escritório. Escolha um dos canais abaixo e peça o diagnóstico gratuito da MERVA.',
    },
    {
      id: 'simulador',
      imageUrl: null,
      title: 'Quanto o seu escritório perde por mês no manual?',
      description: 'Coloque os números do seu escritório e veja o tamanho da conta.',
    },
  ],
  evidence: {
    text: solucoes.insight.text,
    label: solucoes.insight.sourceLabel,
    url: solucoes.insight.sourceHref,
  },
  conversation: ['Olá, MERVA.', 'Quanto tempo vamos recuperar?'],
  channelsLabel: 'Contato com a MERVA',
  simulador: {
    title: 'Quanto o trabalho manual custa ao seu escritório',
    badge: 'Simulação',
    fields: [
      {
        id: 'people',
        label: 'Pessoas na rotina manual',
        initial: 5,
        max: 500,
        step: 1,
        prefix: '',
      },
      {
        id: 'hoursPerWeek',
        label: 'Horas por semana, por pessoa',
        initial: 10,
        max: 40,
        step: 1,
        prefix: '',
      },
      {
        id: 'hourlyCost',
        label: 'Custo de cada hora',
        initial: 40,
        max: 1000,
        step: 5,
        prefix: 'R$',
      },
    ],
    perMonth: 'Por mês',
    perYear: 'Por ano',
    hoursLead: 'São',
    hoursTail: 'por ano em tarefas que a automação pode assumir.',
    note: 'Valores iniciais são um exemplo: troque pelos do seu escritório. Cálculo: pessoas × horas por semana × custo da hora × 4,33 semanas por mês (52 ÷ 12). Roda no navegador; nada é enviado.',
  },
  logoText: 'merva',
  cnpj: 'CNPJ 69.648.245/0001-26',
  location: 'Brasília - Distrito Federal',
  rights: 'merva. Todos os direitos reservados.',
  navLabel: 'Links do rodapé',
  socialLabel: 'Redes e contato da merva',
} as const;
