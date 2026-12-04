import { useState } from 'react';
import { timeContent } from '@/content/equipe';
import { isTeamPhotoPath } from '@/lib/team';
import type { MembroEquipe } from '@/types/content';

/** Card do sócio: foto; no hover sobe o degradê e aparecem nome e cargo (igual ao da VYMPA). */
export function TeamMemberCard({ member }: { member: MembroEquipe }) {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  const hasDetails = Boolean(member.nome || member.cargo || member.descricao);
  const photo =
    isTeamPhotoPath(member.fotoUrl) && failedSource !== member.fotoUrl ? member.fotoUrl : null;
  const titleId = `time-${member.id}-nome`;

  return (
    <article
      data-reveal
      data-reveal-delay={Math.min(300, (member.ordem - 1) * 90)}
      className="team-member"
      data-member={member.id}
      data-has-details={hasDetails}
      aria-labelledby={member.nome ? titleId : undefined}
      aria-label={member.nome ? undefined : `${timeContent.photoAreaLabel} ${member.ordem}`}
    >
      <div className="team-photo">
        {photo && (
          <img
            src={photo}
            alt={member.textoAlternativo}
            width="315"
            height="400"
            loading="lazy"
            decoding="async"
            style={{ objectPosition: member.posicaoFoto || '50% 40%' }}
            onError={() => setFailedSource(photo)}
          />
        )}
      </div>
      <div className="team-overlay" aria-hidden="true" />
      <div className="team-member-info">
        {member.nome && <h3 id={titleId}>{member.nome}</h3>}
        {member.cargo && <p className="team-role">{member.cargo}</p>}
        {member.descricao && <p className="team-description">{member.descricao}</p>}
      </div>
    </article>
  );
}
