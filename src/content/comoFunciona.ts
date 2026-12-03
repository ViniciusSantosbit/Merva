export type EtapaIcon =
  'diagnostico' | 'mapeamento' | 'desenvolvimento' | 'validacao' | 'implantacao' | 'suporte';

export const comoFunciona = {
  eyebrow: 'Como funciona',
  title: 'Do diagnóstico ao suporte, sem surpresas.',
  subtitle: 'Seis etapas claras. O escritório sabe o que está sendo feito em cada uma.',
  etapas: [
    {
      id: 'diagnostico',
      icon: 'diagnostico',
      title: 'Diagnóstico',
      text: 'Entendemos onde o escritório perde mais tempo.',
      area: 'Negócios e contábil',
    },
    {
      id: 'mapeamento',
      icon: 'mapeamento',
      title: 'Mapeamento',
      text: 'Desenhamos, passo a passo, como o trabalho é feito hoje.',
      area: 'Contábil',
    },
    {
      id: 'desenvolvimento',
      icon: 'desenvolvimento',
      title: 'Desenvolvimento',
      text: 'Construímos a automação sob medida, com as regras do escritório.',
      area: 'Tecnologia',
    },
    {
      id: 'validacao',
      icon: 'validacao',
      title: 'Validação',
      text: 'Revisão contábil, técnica e funcional antes de entrar no ar.',
      area: 'Toda a equipe',
    },
    {
      id: 'implantacao',
      icon: 'implantacao',
      title: 'Implantação',
      text: 'A solução entra em uso, com acompanhamento de perto.',
      area: 'Tecnologia',
    },
    {
      id: 'suporte',
      icon: 'suporte',
      title: 'Suporte',
      text: 'Seguimos ao lado do escritório depois da entrega.',
      area: 'Toda a equipe',
    },
  ],
  validacao: {
    title: 'Validação em três frentes',
    items: [
      {
        id: 'contabil',
        title: 'Contábil',
        text: 'As regras e os números fazem sentido para o contador.',
      },
      { id: 'tecnica', title: 'Técnica', text: 'Dados protegidos e integrações funcionando.' },
      { id: 'funcional', title: 'Funcional', text: 'Resolve a rotina de quem usa todo dia.' },
    ],
  },
  cta: 'Agendar diagnóstico',
} as const;
