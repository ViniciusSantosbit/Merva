export type SolucaoIcon =
  'notas' | 'conciliacao' | 'documentos' | 'prazos' | 'reforma' | 'integracao';

/** Fotos do card: Unsplash (licença Unsplash, uso livre). */
export const solucoes = {
  eyebrow: 'Soluções',
  title: 'Horas da sua equipe estão sendo queimadas em tarefas que não geram valor.',
  subtitle:
    'Desenvolvemos fluxos inteligentes e personalizados para cada etapa do seu escritório, reduzindo o retrabalho e acelerando suas entregas.',
  manualLabel: 'Hoje, no manual',
  mervaLabel: 'Com a MERVA',
  moreLabel: 'Ver detalhes',
  emBreveLabel: 'Em breve',
  cards: [
    {
      id: 'notas',
      icon: 'notas',
      image: '/solucoes/notas.webp',
      title: 'Notas e impostos',
      manual: 'Imposto conferido nota por nota.',
      merva: 'Confere os impostos sozinha. O contador revisa.',
      detail: {
        manual:
          'O fluxo é importar as notas, conferir os impostos e só então o contador decide se as informações seguem para o cliente. Emissão, importação e verificação para lançamento, somadas ao trabalho com planilhas, tomam boa parte das horas da equipe.',
        merva: [
          'Importa as notas automaticamente.',
          'Confere a apuração dos impostos e destaca divergências.',
          'Entrega ao contador só o que precisa de decisão.',
          'Registra cada passo, para consulta e auditoria.',
        ],
      },
    },
    {
      id: 'conciliacao',
      icon: 'conciliacao',
      image: '/solucoes/conciliacao.webp',
      title: 'Conciliação',
      manual: 'Lançamentos classificados à mão.',
      merva: 'Classifica com as regras do seu escritório.',
      detail: {
        manual:
          'A conciliação e a classificação são, em grande parte, manuais e sem controle do tempo gasto por cliente. Sem robô ou extensão, a tarefa leva dias. Extensões simples ajudam, mas não conhecem as regras do seu escritório.',
        merva: [
          'Sugere a classificação de cada lançamento com as regras do escritório.',
          'O contador confirma ou corrige, e a decisão fica registrada.',
          'Sinaliza o que não bate, para revisão antes do fechamento.',
          'Passa a medir o tempo gasto por cliente.',
        ],
      },
    },
    {
      id: 'documentos',
      icon: 'documentos',
      image: '/solucoes/documentos.webp',
      title: 'Documentos dos clientes',
      manual: 'Extratos organizados à mão.',
      merva: 'Captura e organiza sozinha, cliente por cliente.',
      detail: {
        manual:
          'Os extratos chegam por e-mail, cada cliente no seu formato. As notas fiscais são buscadas ativamente pelo fiscal, e as notas de entrada ainda são conferidas em outro aplicativo para tratar a substituição tributária.',
        merva: [
          'Reúne os documentos em um único fluxo.',
          'Organiza por cliente e por período, sem renomear arquivo na mão.',
          'Confere as notas de entrada para a substituição tributária.',
          'Avisa quais clientes ainda não enviaram.',
        ],
      },
    },
    {
      id: 'prazos',
      icon: 'prazos',
      image: '/solucoes/prazos.webp',
      title: 'Prazos e pendências',
      manual: 'Prazos controlados em planilha.',
      merva: 'Painel automático de prazos, certidões e pendências.',
      detail: {
        manual:
          'O controle de prazos, certidões e pendências fiscais é feito em planilha, com um lembrete diário que informa quantas pendências restam. Depende de alguém atualizar e de ninguém esquecer.',
        merva: [
          'Monta o painel de prazos, certidões e pendências por cliente.',
          'Alerta antes do vencimento, não depois.',
          'Atualiza sozinho, sem depender da planilha.',
          'Dá ao sócio uma visão única do que está em aberto.',
        ],
      },
    },
    {
      id: 'reforma',
      icon: 'reforma',
      image: '/solucoes/reforma.webp',
      title: 'Reforma tributária',
      manual: 'Simulação refeita a cada regra nova.',
      merva: 'Simulador de impacto por cliente, sempre atualizado.',
      emBreve: true,
      detail: {
        manual:
          'As regras da reforma tributária continuam mudando. O escritório acompanha o impacto estimado de aumento de imposto para cada empresa e refaz a simulação a cada evolução.',
        merva: [
          'Simula o impacto da reforma por cliente.',
          'Atualiza a simulação quando as regras mudam.',
          'Ajuda o contador a orientar o cliente com antecedência.',
          'Em desenvolvimento: sem data fechada e sem promessa de resultado.',
        ],
      },
    },
    {
      id: 'integracao',
      icon: 'integracao',
      image: '/solucoes/integracao.webp',
      title: 'Sistemas',
      manual: 'Mesmo dado digitado várias vezes.',
      merva: 'Conecta o que você já usa, por APIs oficiais.',
      detail: {
        manual:
          'O mesmo dado é digitado mais de uma vez porque o sistema contábil, os aplicativos de apoio e as planilhas não conversam entre si. Isso gera retrabalho e risco de divergência.',
        merva: [
          'Conecta os sistemas que você já usa, por APIs oficiais e exportações dos seus próprios dados.',
          'O dado entra uma vez e aparece onde precisa.',
          'Sem trocar o sistema do escritório.',
          'Respeita contratos, licenças e a LGPD.',
        ],
      },
    },
  ],
  modal: {
    manualTitle: 'Como é hoje',
    mervaTitle: 'Como a MERVA resolve',
    closeLabel: 'Fechar detalhes',
    note: 'Exemplos baseados em entrevista com um profissional de escritório contábil. Cada escritório é diferente: validamos no diagnóstico.',
    cta: 'Agendar diagnóstico',
  },
  humanNote:
    'Sem trocar o sistema que você já usa. IA sempre com supervisão humana: o contador decide, a MERVA executa o repetitivo.',
  insight: {
    text: 'Dos contadores ouvidos em pesquisa do CFC, 78% já usam IA toda semana, mas 68% dos escritórios não oferecem capacitação.',
    sourceLabel: 'Fonte: CFC, Fenacon e IOB (2026, 393 profissionais)',
    sourceHref:
      'https://cfc.org.br/noticias/pesquisa-mostra-avanco-da-inteligencia-artificial-na-rotina-dos-profissionais-da-contabilidade/',
  },
} as const;
