export type EtapaIcon =
  'diagnostico' | 'mapeamento' | 'desenvolvimento' | 'validacao' | 'implantacao' | 'suporte';

export const comoFunciona = {
  eyebrow: 'Processo',
  title: 'Como funciona',
  subtitle:
    'Seis etapas claras, do primeiro diagnóstico ao suporte. O escritório sabe o que está sendo feito em cada uma.',
  etapas: [
    {
      id: 'diagnostico',
      icon: 'diagnostico',
      title: 'Diagnóstico',
      text: 'Entendemos onde o escritório perde mais tempo.',
      benefits: [
        'Conversa objetiva com o sócio',
        'Foco nas tarefas que mais consomem tempo',
        'Sem jargão técnico',
      ],
    },
    {
      id: 'mapeamento',
      icon: 'mapeamento',
      title: 'Mapeamento',
      text: 'Desenhamos, passo a passo, como o trabalho é feito hoje.',
      benefits: [
        'Fluxo atual desenhado com o contador',
        'Regras do escritório documentadas',
        'Pontos de retrabalho identificados',
      ],
    },
    {
      id: 'desenvolvimento',
      icon: 'desenvolvimento',
      title: 'Desenvolvimento',
      text: 'Construímos a automação sob medida, com as regras do escritório.',
      benefits: [
        'Feito para a sua rotina, não um modelo pronto',
        'Conecta os sistemas que você já usa',
        'Entregas por etapas',
      ],
    },
    {
      id: 'validacao',
      icon: 'validacao',
      title: 'Validação',
      text: 'Nada entra no ar sem passar por três revisões.',
      benefits: [
        'Contábil: regras e números fazem sentido',
        'Técnica: dados protegidos, integrações funcionando',
        'Funcional: resolve a rotina de quem usa',
      ],
    },
    {
      id: 'implantacao',
      icon: 'implantacao',
      title: 'Implantação',
      text: 'A solução entra em uso, com acompanhamento de perto.',
      benefits: [
        'Entrada em uso acompanhada',
        'Equipe orientada na prática',
        'Ajustes logo no início do uso',
      ],
    },
    {
      id: 'suporte',
      icon: 'suporte',
      title: 'Suporte',
      text: 'Seguimos ao lado do escritório depois da entrega.',
      benefits: [
        'Dúvidas e incidentes atendidos',
        'Correções e atualizações',
        'Novas automações sob demanda',
      ],
    },
  ],
  contraste: {
    esquerda: {
      title: 'Do caos manual',
      text: 'Mapeamos processos lentos, planilhas dispersas e retrabalho operacional.',
    },
    direita: {
      title: 'À operação autônoma',
      text: 'Entregamos um fluxo centralizado, rastreável e pronto para escalar.',
    },
  },
  cta: 'Marcar reunião',
} as const;
