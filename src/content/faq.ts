/**
 * Perguntas frequentes. Todo número aqui tem fonte com link (e não se repete em outro arquivo).
 * Estrutura inspirada na FAQ da Auton (autoncy.com), adaptada para escritórios de contabilidade.
 */

export interface FaqFonte {
  label: string;
  href: string;
}

export interface FaqItem {
  id: string;
  pergunta: string;
  /** Cada item é um parágrafo. */
  resposta: readonly string[];
  fontes?: readonly FaqFonte[];
}

export const faq = {
  eyebrow: 'FAQ',
  title: 'O que perguntam antes de começar.',
  subtitle: 'Respostas diretas para as dúvidas mais comuns de quem está pensando em automatizar o escritório.',
  fontesLabel: 'Fontes',
  items: [
    {
      id: 'funciona',
      pergunta: 'Funciona para o meu escritório?',
      resposta: [
        'Sim. A MERVA foi construída especificamente para escritórios de contabilidade. Conhecemos a rotina do setor: notas e impostos, conciliação, documentos de clientes, prazos e integração entre sistemas.',
        'Um dos nossos diretores tem experiência na área contábil e viveu de perto a maior dor dos escritórios: a equipe presa em trabalho manual e repetitivo enquanto os prazos apertam. A MERVA nasceu para resolver exatamente isso.',
        'Toda tarefa que a sua equipe repete todo mês, em planilha, e-mail ou WhatsApp, pode ser automatizada. No diagnóstico gratuito identificamos exatamente onde está o maior ganho para o seu escritório e apresentamos o plano para capturá-lo.',
      ],
    },
    {
      id: 'sistema',
      pergunta: 'Preciso trocar o sistema que já uso?',
      resposta: [
        'Não. A MERVA se conecta ao que o escritório já usa, por APIs oficiais e exportações dos seus próprios dados. O dado entra uma vez e aparece onde precisa, sem trocar o sistema contábil.',
      ],
    },
    {
      id: 'erro',
      pergunta: 'E se a IA errar?',
      resposta: [
        'Toda automação tem supervisão humana. Quando a IA não tem certeza, ela não decide: sinaliza e passa para o contador.',
        'No começo trabalhamos em modo copiloto: a IA sugere e a sua equipe aprova. A autonomia só aumenta quando você decidir.',
      ],
    },
    {
      id: 'custo',
      pergunta: 'Quanto custa?',
      resposta: [
        'Depende do tamanho do escritório e do que vamos automatizar. Por isso não trabalhamos com tabela fechada.',
        'Ao entrarmos em contato, fazemos o planejamento junto com você e, com o escopo definido, passamos os valores de forma clara, antes de qualquer compromisso.',
      ],
    },
    {
      id: 'contrato',
      pergunta: 'Vocês trabalham com contrato?',
      resposta: [
        'Sim. Todo projeto é formalizado em contrato, com escopo, prazos, responsabilidades e cláusulas de confidencialidade e de proteção de dados.',
        'Segurança faz parte do serviço desde o primeiro dia: acesso apenas ao que o projeto precisa, registro de cada ação das automações e nada é feito sem o seu aval.',
      ],
    },
    {
      id: 'lgpd',
      pergunta: 'E os dados dos meus clientes? Como fica a LGPD?',
      resposta: [
        'Seguimos a LGPD. O escritório continua sendo o controlador dos dados e a MERVA atua como operadora, com essas responsabilidades descritas em contrato.',
        'Não usamos os dados do seu escritório para treinar modelos de IA. Usamos provedores que não treinam com os dados enviados, mandamos para a IA só o mínimo necessário (mascarando CPF, CNPJ e outros dados pessoais quando possível), restringimos o acesso por pessoa e registramos cada consulta.',
        'Isso importa: no Brasil, o custo médio de uma violação de dados chegou a R$ 7,19 milhões em 2025, e 87% das empresas brasileiras ainda não têm política de governança de IA. O uso de IA sem controle, o chamado shadow AI, aumenta o prejuízo de um vazamento.',
      ],
      fontes: [
        {
          label: 'IBM, Cost of a Data Breach 2025: Brasil',
          href: 'https://www.prnewswire.com/br/comunicados-para-a-imprensa/relatorio-da-ibm-custo-medio-de-uma-violacao-de-dados-no-brasil-atinge-r-7-19-milhoes-302517777.html',
        },
      ],
    },
    {
      id: 'por-que-agora',
      pergunta: 'Por que adotar IA agora, e não depois?',
      resposta: [
        'Porque o mercado já virou. Em 2025, 88% das organizações ouvidas pela McKinsey usavam IA em pelo menos uma área do negócio. Quem demora compete com escritórios que entregam mais rápido e com a mesma equipe.',
        'O ganho é tempo: profissionais ouvidos pela Thomson Reuters esperam que a IA libere cerca de 5 horas por semana de cada pessoa. Num escritório, são horas que voltam para análise, atendimento e novos clientes.',
        'Migrar rápido não é fazer tudo de uma vez: começamos pelo processo que mais consome horas e ampliamos a partir do resultado.',
      ],
      fontes: [
        {
          label: 'McKinsey, The state of AI in 2025',
          href: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025',
        },
        {
          label: 'Thomson Reuters, Future of Professionals 2025',
          href: 'https://www.thomsonreuters.com/en/institute/reports/future-of-professionals-2025',
        },
      ],
    },
    {
      id: 'cancelar',
      pergunta: 'E se eu quiser cancelar o contrato?',
      resposta: [
        'Conversamos. Se o serviço não fizer mais sentido para o escritório, negociamos a saída buscando sempre o melhor para você, com transparência sobre prazos e valores.',
        'Seus dados são seus: na saída, devolvemos o que for do escritório e encerramos os acessos.',
      ],
    },
    {
      id: 'experiencia',
      pergunta: 'Vocês já trabalharam com empresas reais?',
      resposta: [
        'Sim. A nossa equipe já atuou em empresas dos setores jurídico e contábil. Você vê essas empresas na seção Time, logo acima.',
      ],
    },
  ] satisfies readonly FaqItem[],
  /** Foto do painel da direita para cada pergunta (Unsplash, licença livre). */
  imagens: {
    funciona: { src: '/faq/funciona.webp', alt: 'Equipe reunida em mesa de escritório analisando documentos' },
    sistema: { src: '/faq/sistema.webp', alt: 'Notebook com painel de gráficos e indicadores' },
    erro: { src: '/faq/erro.webp', alt: 'Tela com relatórios e gráficos sendo revisados' },
    custo: { src: '/faq/custo.webp', alt: 'Mão digitando em uma calculadora ao lado do teclado' },
    contrato: { src: '/faq/contrato.webp', alt: 'Pessoa assinando um contrato com caneta' },
    lgpd: { src: '/faq/lgpd.webp', alt: 'Placa de circuito em close, representando segurança de dados' },
    'por-que-agora': { src: '/faq/por-que-agora.webp', alt: 'Duas profissionais conversando sobre resultados em um tablet' },
    cancelar: { src: '/faq/cancelar.webp', alt: 'Aperto de mãos entre duas pessoas em reunião' },
    experiencia: { src: '/faq/experiencia.webp', alt: 'Escritório corporativo moderno com estações de trabalho' },
  } as Record<string, { src: string; alt: string }>,
  imagemFallback: 'MERVA',
} as const;
