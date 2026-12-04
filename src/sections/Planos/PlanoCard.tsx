import { ArrowUpRight, Bot, Check, Cpu, Workflow } from 'lucide-react';
import type { ComponentType, CSSProperties } from 'react';
import { planos, type PlanoIcon } from '@/content/planos';
import { useCardTilt } from '@/hooks/useCardTilt';
import { buildDiagnosticoMailto } from '@/lib/contact';

type Plano = (typeof planos.items)[number];

const ICONS: Record<PlanoIcon, ComponentType<{ size?: number; 'aria-hidden'?: boolean }>> = {
  automacao: Workflow,
  'sistema-ia': Cpu,
  'agente-ia': Bot,
};

const ACCENT: Record<PlanoIcon, string> = {
  automacao: '#5faa4a',
  'sistema-ia': '#b4f84c',
  'agente-ia': '#4ade80',
};

export function PlanoCard({ plano, delay }: { plano: Plano; delay: number }) {
  const accent = ACCENT[plano.icon];
  const tiltRef = useCardTilt(accent);
  const Icon = ICONS[plano.icon];
  const titleId = `plano-${plano.id}-title`;

  return (
    <li className="flex min-w-0" data-reveal data-reveal-delay={delay}>
      <article
        ref={tiltRef}
        aria-labelledby={titleId}
        style={{ '--plano-accent': accent } as CSSProperties}
        className="plano-card flex flex-col rounded-3xl border border-line bg-surface px-6 py-5 text-left"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line pb-2.5 text-xs font-semibold tracking-[0.1em] text-(--plano-accent) uppercase">
          <span>{plano.name}</span>
          <Icon size={20} aria-hidden={true} />
        </div>

        <div className="mt-4 flex-1">
          <h3
            id={titleId}
            className="font-display text-lg leading-[1.2] font-bold tracking-[-0.02em] text-balance text-white xl:min-h-[3.5rem] xl:text-[1.1rem]"
          >
            {plano.title}
          </h3>
          <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted xl:min-h-[5rem]">
            {plano.text}
          </p>

          <p className="mt-2.5 text-xs font-semibold tracking-widest text-white uppercase">
            {planos.deliveriesLabel}
          </p>
          <ul className="mt-2.5 grid gap-2">
            {plano.deliveries.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[0.8125rem] leading-relaxed text-muted"
              >
                <Check
                  aria-hidden={true}
                  size={16}
                  className="mt-0.5 shrink-0 text-(--plano-accent)"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <a
          href={buildDiagnosticoMailto()}
          aria-label={`${plano.cta}: ${plano.name}`}
          className="mt-5 flex min-h-10 items-center justify-between gap-3 rounded-xl border border-(--plano-accent) px-5 text-sm font-semibold text-(--plano-accent) transition-colors hover:bg-(--plano-accent)/10"
        >
          {plano.cta}
          <ArrowUpRight aria-hidden={true} size={18} />
        </a>
      </article>
    </li>
  );
}
