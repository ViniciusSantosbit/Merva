import type { EmpresaAutorizada } from '@/types/content';

/**
 * Empresas da equipe (nunca "clientes MERVA").
 * Só inclua uma empresa com autorização registrada.
 * Enquanto a lista estiver vazia, o link "Experiência" some da navbar.
 */
export const empresasAutorizadas: readonly EmpresaAutorizada[] = [];
