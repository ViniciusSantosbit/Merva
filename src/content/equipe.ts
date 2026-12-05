import type { MembroEquipe } from '@/types/content';

/** Quatro sócios. Perfis com status "rascunho" aparecem só no `npm run dev`. */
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
    ordem: 4,
    status: 'publicado',
  },
  {
    id: 'socio-03',
    nome: 'Alessandro Borges',
    cargo: 'Diretor de Gestão',
    descricao: '',
    fotoUrl: '/equipe/alessandro-borges.webp',
    textoAlternativo: 'Alessandro Borges, Diretor de Gestão da MERVA',
    posicaoFoto: '50% 40%',
    ordem: 3,
    status: 'publicado',
  },
  {
    id: 'socio-04',
    nome: 'Matheus de Alcântara',
    cargo: 'Diretor de Desenvolvimento',
    descricao: '',
    fotoUrl: '/equipe/matheus-de-alcantara.webp',
    textoAlternativo: 'Matheus de Alcântara, Diretor de Desenvolvimento da MERVA',
    posicaoFoto: '50% 30%',
    ordem: 2,
    status: 'publicado',
  },
];

export const timeContent = {
  eyebrow: 'Time',
  title: 'Time da MERVA',
  photoAreaLabel: 'Área de fotografia do sócio',
} as const;
