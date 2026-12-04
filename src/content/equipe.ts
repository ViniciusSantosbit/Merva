import type { MembroEquipe } from '@/types/content';

/** Quatro posições. Rascunhos aparecem só no `npm run dev` até receberem foto e dados. */
export const equipe: readonly MembroEquipe[] = [
  {
    id: 'socio-01',
    nome: 'Vinicius Santos',
    cargo: 'Diretor de Negócios',
    descricao: '',
    fotoUrl: '/equipe/vinicius-santos.webp',
    textoAlternativo: 'Vinicius Santos, Diretor de Negócios da MERVA',
    posicaoFoto: '50% 40%',
    ordem: 1,
    status: 'publicado',
  },
  {
    id: 'socio-02',
    nome: 'Ronald Salomé',
    cargo: 'Diretor de Marketing',
    descricao: '',
    fotoUrl: '/equipe/ronald-salome.jpg',
    textoAlternativo: 'Ronald Salomé, Diretor de Marketing da MERVA',
    posicaoFoto: '50% 40%',
    ordem: 2,
    status: 'publicado',
  },
  {
    id: 'socio-03',
    nome: '[PENDENTE: nome do sócio 3]',
    cargo: '[PENDENTE: cargo]',
    descricao: '',
    fotoUrl: null,
    textoAlternativo: '',
    posicaoFoto: '50% 40%',
    ordem: 3,
    status: 'rascunho',
  },
  {
    id: 'socio-04',
    nome: '[PENDENTE: nome do sócio 4]',
    cargo: '[PENDENTE: cargo]',
    descricao: '',
    fotoUrl: null,
    textoAlternativo: '',
    posicaoFoto: '50% 40%',
    ordem: 4,
    status: 'rascunho',
  },
];

export const timeContent = {
  eyebrow: 'Time',
  title: 'Nosso Time',
  photoAreaLabel: 'Área de fotografia do sócio',
} as const;
