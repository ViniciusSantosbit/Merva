import type { NavLink } from '@/types/content';

export const navigationText = {
  skipLink: 'Pular para o conteúdo',
  logoAlt: 'MERVA — página inicial',
  logoText: 'MERVA',
  navLabel: 'Navegação principal',
  menuOpen: 'Abrir menu',
  menuClose: 'Fechar menu',
  cta: 'Agendar diagnóstico',
} as const;

/** As empresas da equipe ficam dentro da seção Time, por isso não há link "Experiência". */
export const navLinks: readonly NavLink[] = [
  { id: 'inicio', icon: 'home', label: 'Início' },
  { id: 'solucoes', icon: 'layers', label: 'Soluções' },
  { id: 'como-funciona', icon: 'workflow', label: 'Como funciona' },
  { id: 'planos', icon: 'compass', label: 'Planos' },
  { id: 'time', icon: 'users', label: 'Time' },
  { id: 'faq', icon: 'help', label: 'FAQ' },
];
