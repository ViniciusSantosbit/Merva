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
  { id: 'inicio', icon: 'home', label: 'Início' },
  { id: 'solucoes', icon: 'layers', label: 'Soluções' },
  { id: 'como-funciona', icon: 'workflow', label: 'Como funciona' },
  { id: 'planos', icon: 'compass', label: 'Planos' },
  { id: 'experiencia', icon: 'briefcase', label: 'Experiência' },
  { id: 'time', icon: 'users', label: 'Time' },
  { id: 'faq', icon: 'help', label: 'FAQ' },
];

/** "Experiência" só aparece quando há empresa autorizada. */
export function getNavLinks(empresas: readonly EmpresaAutorizada[]): NavLink[] {
  return allLinks.filter((link) => link.id !== 'experiencia' || empresas.length > 0);
}

export const navLinks = getNavLinks(empresasAutorizadas);
