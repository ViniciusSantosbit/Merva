import { ArrowRight } from 'lucide-react';
import { comoFunciona } from '@/content/comoFunciona';
import { buildDiagnosticoMailto } from '@/lib/contact';
import { HowItWorksFlow } from './HowItWorksFlow';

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

        <div className="mt-8">
          <HowItWorksFlow />
        </div>

        <div className="mt-6 text-center">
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
