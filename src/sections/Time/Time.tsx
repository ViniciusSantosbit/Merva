import { equipe, timeContent } from '@/content/equipe';
import { empresasAutorizadas, experienciaContent } from '@/content/experiencia';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { selectTeamMembers } from '@/lib/team';
import type { EmpresaAutorizada, MembroEquipe } from '@/types/content';
import { ExperienciaCarousel } from './ExperienciaCarousel';
import { TeamMemberCard } from './TeamMemberCard';
import './time.css';

export function Time({
  members = equipe,
  empresas = empresasAutorizadas,
  includeDrafts = import.meta.env.DEV,
}: {
  members?: readonly MembroEquipe[];
  empresas?: readonly EmpresaAutorizada[];
  includeDrafts?: boolean;
}) {
  const rootRef = useScrollReveal();
  const [titleBefore = '', titleAfter = ''] = timeContent.title.split('MERVA');
  const visible = selectTeamMembers(members, includeDrafts);

  return (
    <section
      ref={rootRef}
      id="time"
      aria-labelledby="time-title"
      className="relative -scroll-mt-[12px] px-4 pt-8 pb-20 lg:-scroll-mt-[20px] lg:pt-10 lg:pb-28"
    >
      <div className="container-site">
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-block border border-white px-4 py-2 text-xs font-semibold tracking-[0.25em] text-white uppercase">
            {timeContent.eyebrow}
          </p>
          <h2
            id="time-title"
            data-reveal
            className="mt-4 font-display text-[clamp(2rem,1.4rem+2.4vw,3.5rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-balance text-white"
          >
            {titleBefore}
            <span className="text-lime">MERVA</span>
            {titleAfter}
          </h2>
        </div>

        {visible.length > 0 && (
          <div className="team-grid mt-10">
            {visible.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        )}

        {empresas.length > 0 && (
          <div className="mt-20 text-center">
            <h3 data-reveal className="font-display text-xl font-bold text-white lg:text-2xl">
              {experienciaContent.title}
            </h3>
            <div data-reveal data-reveal-delay={90} className="mt-4">
              <ExperienciaCarousel empresas={empresas} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
