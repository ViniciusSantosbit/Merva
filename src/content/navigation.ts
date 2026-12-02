import { empresasAutorizadas } from '@/content/experiencia';
import type { EmpresaAutorizada, NavLink } from '@/types/content';

export const navigationText = {
  skipLink: 'Pular para o conteúdo',
  logoAlt: 'MERVA — página inicial',
  logoText: 'MERVA',
  navLabel: 'Navegação principal',
  menuOpen: 'Abrir menu',
  menuClose: 'Fechar menu',
  cta: 'Agendar diagnóstico',
} as const;

const allLinks: readonly NavLink[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'solucoes', label: 'Soluções' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'time', label: 'Time' },
  { id: 'faq', label: 'FAQ' },
];

/** "Experiência" só aparece quando há empresa autorizada. */
export function getNavLinks(empresas: readonly EmpresaAutorizada[]): NavLink[] {
  return allLinks.filter((link) => link.id !== 'experiencia' || empresas.length > 0);
}

export const navLinks = getNavLinks(empresasAutorizadas);
