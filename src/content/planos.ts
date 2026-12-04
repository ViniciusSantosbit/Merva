export type PlanoIcon = 'automacao' | 'sistema-ia' | 'agente-ia';

export const planos = {
  eyebrow: 'Planos',
  title: 'Escolha como a MERVA entra na sua operação.',
  subtitle:
    'Escritórios que implementam IA escalam sem inflar a equipe. Comece pela automação ou avance para agentes inteligentes.',
  deliveriesLabel: 'Principais entregas',
  note: 'O escopo de cada plano é definido no diagnóstico, conforme a rotina e os sistemas do escritório. IA sempre com supervisão humana.',
  items: [
    {
      id: 'automacao',
      icon: 'automacao',
      name: 'Automação de rotinas',
      title: 'Automações sob medida para as tarefas que mais consomem tempo',
      text: 'Mapeamos como o trabalho é feito hoje e construímos fluxos com as regras do seu escritório, conectados aos sistemas que você já usa.',
      deliveries: [
        'Diagnóstico das tarefas que mais consomem tempo.',
        'Mapeamento do fluxo atual e das regras do escritório.',
        'Automações para notas, conciliação, documentos e prazos.',
        'Conexão com os sistemas já usados, por APIs oficiais.',
        'Validação contábil, técnica e funcional antes de entrar no ar.',
      ],
      cta: 'Conversar sobre este plano',
    },
    {
      id: 'sistema-ia',
      icon: 'sistema-ia',
      name: 'Sistema personalizado + IA',
      title: 'Uma plataforma com a identidade do escritório e IA aplicada à operação',
      text: 'Centralizamos informações, rotinas e acompanhamento em um só lugar, com inteligência artificial que apoia o contador e nunca decide por ele.',
      deliveries: [
        'Painel central de clientes, prazos e pendências.',
        'Assistente de IA para consulta de informações internas autorizadas.',
        'Fluxos com revisão humana e registro de cada passo.',
        'Implantação acompanhada e equipe orientada na prática.',
        'Suporte, correções e novas automações sob demanda.',
      ],
      cta: 'Conversar sobre este plano',
    },
    {
      id: 'agente-ia',
      icon: 'agente-ia',
      name: 'Agente de IA para uma função',
      title: 'Um agente de IA que assume uma função inteira da rotina',
      text: 'Escolhemos uma função do escritório, como o RH, e construímos um agente que executa o que ela faz hoje, do começo ao fim, com supervisão humana.',
      deliveries: [
        'Mapeamento de tudo o que a função faz hoje.',
        'Envio de mensagens e comunicados pelos canais do escritório.',
        'Relatórios e planilhas gerados sozinhos, como o relatório de ponto.',
        'Tarefas recorrentes executadas de ponta a ponta.',
        'Decisões sensíveis com aprovação humana e registro de cada ação.',
      ],
      cta: 'Conversar sobre este plano',
    },
  ],
} as const;
