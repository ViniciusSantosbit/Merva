import type { EmpresaAutorizada } from '@/types/content';

/**
 * Empresas da equipe (nunca "clientes MERVA"), exibidas abaixo dos cards da seção Time.
 * Só inclua uma empresa com autorização registrada.
 */
export const empresasAutorizadas: readonly EmpresaAutorizada[] = [
  {
    id: 'montezuma-conde',
    nome: 'Montezuma & Conde',
    autorizacao:
      'Indicada por Vinicius Santos em 04/12/2026 (serviços prestados pela equipe); logo já divulgada no site da VYMPA. [PENDENTE: anexar registro formal da autorização]',
    area: 'Jurídico',
    logoUrl: '/experiencia/montezuma-conde.png',
    logoEscala: 110,
    logoLargura: 714,
    logoAltura: 349,
    textoAlternativo: 'Montezuma & Conde',
  },
  {
    id: 'auditar',
    nome: 'Auditar',
    subtitulo: 'Assessoria Contábil',
    autorizacao:
      'Indicada por Vinicius Santos em 04/12/2026 (serviços prestados pela equipe). [PENDENTE: anexar registro formal da autorização]',
    area: 'Contábil',
    logoUrl: '/experiencia/auditar.webp',
    logoEscala: 72,
    logoLargura: 640,
    logoAltura: 505,
    textoAlternativo: 'Auditar Assessoria Contábil',
  },
];

export const experienciaContent = {
  title: 'Empresas em que nossa equipe já atuou',
  listLabel: 'Empresas atendidas pela equipe da MERVA',
  previous: 'Empresa anterior',
  next: 'Próxima empresa',
} as const;
