import {
  ArrowRight,
  Code2,
  LifeBuoy,
  MessagesSquare,
  Rocket,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { comoFunciona, type EtapaIcon } from '@/content/comoFunciona';
import { buildDiagnosticoMailto } from '@/lib/contact';

const ICONS: Record<EtapaIcon, ComponentType<{ size?: number; 'aria-hidden'?: boolean }>> = {
  diagnostico: MessagesSquare,
  mapeamento: Workflow,
  desenvolvimento: Code2,
  validacao: ShieldCheck,
  implantacao: Rocket,
  suporte: LifeBuoy,
};

export function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="relative -scroll-mt-[88px] px-4 py-20 lg:-scroll-mt-[155px] lg:py-28"
    >
      <div className="container-site">
        <p className="text-sm font-semibold tracking-widest text-lime uppercase">
          {comoFunciona.eyebrow}
        </p>
        <h2
          id="como-funciona-title"
          className="mt-3 max-w-[22ch] font-display text-[clamp(2rem,1.4rem+2.4vw,3.5rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-white"
        >
          {comoFunciona.title}
        </h2>
        <p className="mt-4 max-w-[52ch] text-lg text-muted">{comoFunciona.subtitle}</p>

        <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {comoFunciona.etapas.map((etapa, index) => {
            const Icon = ICONS[etapa.icon];
            return (
              <li
                key={etapa.id}
                className="rounded-2xl border border-line bg-surface/70 p-5 transition-colors hover:border-lime/40 lg:p-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-8 items-center justify-center rounded-full bg-lime/10 font-display text-sm font-bold text-lime"
                  >
                    {index + 1}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">{etapa.title}</h3>
                  <span className="ml-auto text-lime">
                    <Icon size={18} aria-hidden={true} />
                  </span>
                </div>
                <p className="mt-3 text-sm text-white">{etapa.text}</p>
                <p className="mt-3 text-xs font-semibold tracking-widest text-muted uppercase">
                  {etapa.area}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 rounded-2xl border border-lime/30 bg-lime/5 p-5 lg:p-6">
          <h3 className="font-display text-lg font-bold text-white">
            {comoFunciona.validacao.title}
          </h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {comoFunciona.validacao.items.map((item) => (
              <li key={item.id}>
                <p className="text-xs font-semibold tracking-widest text-lime uppercase">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-white">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <a
          href={buildDiagnosticoMailto()}
          className="group mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-linear-to-r from-green-mid to-lime px-6 text-sm font-semibold text-bg"
        >
          {comoFunciona.cta}
          <ArrowRight
            aria-hidden="true"
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </a>
      </div>
    </section>
  );
}
