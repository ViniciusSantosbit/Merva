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

type Etapa = (typeof comoFunciona.etapas)[number];

/** Divide as etapas em linhas de 3, como a grade do desktop. */
const linhas: Etapa[][] = [comoFunciona.etapas.slice(0, 3), comoFunciona.etapas.slice(3)];

function Numero({ n, className = '' }: { n: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-8 items-center justify-center rounded-full bg-surface font-display text-sm font-bold text-white ring-4 ring-bg ${className}`}
    >
      {n}
    </span>
  );
}

export function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="relative -scroll-mt-[76px] px-4 py-14 lg:py-20"
    >
      <div className="container-site">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-block border border-white px-4 py-2 text-xs font-semibold tracking-[0.25em] text-white uppercase">
            {comoFunciona.eyebrow}
          </p>
          <h2
            id="como-funciona-title"
            className="font-display text-[clamp(1.75rem,1.3rem+1.8vw,2.75rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-white"
          >
            {comoFunciona.title}
          </h2>
          <p className="mt-3 text-base text-muted">{comoFunciona.subtitle}</p>
        </div>

        <div className="mx-auto mt-8 max-w-5xl space-y-5">
          {linhas.map((linha, linhaIndex) => (
            <div key={linhaIndex}>
              {/* Números ligados por uma linha (só a partir de md). */}
              <div aria-hidden="true" className="relative mb-3 hidden md:block">
                <div className="absolute top-1/2 left-[16.6667%] h-0.5 w-[66.6667%] -translate-y-1/2 bg-line" />
                <div className="relative grid grid-cols-3">
                  {linha.map((etapa, i) => (
                    <Numero
                      key={etapa.id}
                      n={linhaIndex * 3 + i + 1}
                      className="justify-self-center"
                    />
                  ))}
                </div>
              </div>

              <ol className="grid gap-4 md:grid-cols-3" start={linhaIndex * 3 + 1}>
                {linha.map((etapa, i) => {
                  const Icon = ICONS[etapa.icon];
                  return (
                    <li
                      key={etapa.id}
                      className="relative rounded-2xl border border-line bg-surface/70 p-4 transition-all duration-300 ease-out hover:border-lime/50 hover:bg-surface motion-safe:hover:-translate-y-1"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-lime/10 text-lime">
                          <Icon size={20} aria-hidden={true} />
                        </span>
                        <h3 className="font-display text-xl font-semibold text-white">
                          {etapa.title}
                        </h3>
                        <Numero n={linhaIndex * 3 + i + 1} className="ml-auto md:hidden" />
                      </div>
                      <p className="mb-3 text-sm text-muted">{etapa.text}</p>
                      <ul className="space-y-2">
                        {etapa.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2.5 text-sm text-muted">
                            <span
                              aria-hidden="true"
                              className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-lime/20"
                            >
                              <span className="size-2 rounded-full bg-lime" />
                            </span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>

        <div className="mt-5 text-center">
          <a
            href={buildDiagnosticoMailto()}
            className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-linear-to-r from-green-mid to-lime px-6 text-sm font-semibold text-bg"
          >
            {comoFunciona.cta}
            <ArrowRight
              aria-hidden="true"
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
