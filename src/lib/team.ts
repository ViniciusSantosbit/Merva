import type { MembroEquipe } from '@/types/content';

export function isTeamPhotoPath(path: string | null): path is string {
  return Boolean(path && /^\/equipe\/[a-z0-9][a-z0-9/_-]*\.(webp|avif|png|jpe?g)$/i.test(path));
}

/** Ordena e filtra: fora do modo de desenvolvimento só entram perfis publicados e completos. */
export function selectTeamMembers(
  members: readonly MembroEquipe[],
  includeDrafts: boolean,
): MembroEquipe[] {
  const ids = new Set<string>();
  return members
    .filter((member) => {
      if (
        !member.id.trim() ||
        ids.has(member.id) ||
        !Number.isInteger(member.ordem) ||
        member.ordem < 1
      )
        return false;
      const publishable =
        member.status === 'publicado' &&
        Boolean(member.nome.trim() && member.cargo.trim() && member.textoAlternativo.trim()) &&
        isTeamPhotoPath(member.fotoUrl);
      if (!includeDrafts && !publishable) return false;
      ids.add(member.id);
      return true;
    })
    .sort((a, b) => a.ordem - b.ordem);
}
