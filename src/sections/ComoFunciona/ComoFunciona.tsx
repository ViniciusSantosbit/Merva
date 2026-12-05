import { ArrowRight } from 'lucide-react';
import { comoFunciona } from '@/content/comoFunciona';
import { buildDiagnosticoMailto } from '@/lib/contact';
import { HowItWorksFlow } from './HowItWorksFlow';

export function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="relative -scroll-mt-[12px] overflow-x-clip px-4 pt-8 pb-4 lg:-scroll-mt-[20px] lg:pt-10 lg:pb-6"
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
          <p className="mt-3 text-base text-zinc-400">{comoFunciona.subtitle}</p>
        </div>

        <div className="relative mx-auto mt-8 max-w-5xl">
          <div className="absolute top-1/2 right-full mr-7 hidden w-[min(14rem,calc((100vw_-_1024px)/2_-_3rem))] -translate-y-1/2 text-center min-[1400px]:block">
            <p className="text-base font-semibold text-lime">
              {comoFunciona.contraste.esquerda.title}
            </p>
            <p className="mt-1 text-sm text-zinc-400">{comoFunciona.contraste.esquerda.text}</p>
          </div>
          <div className="absolute top-1/2 left-full ml-2 hidden w-[min(14rem,calc((100vw_-_1024px)/2_-_3rem))] -translate-y-1/2 text-center min-[1400px]:block">
            <p className="text-base font-semibold text-lime">
              {comoFunciona.contraste.direita.title}
            </p>
            <p className="mt-1 text-sm text-zinc-400">{comoFunciona.contraste.direita.text}</p>
          </div>
          <HowItWorksFlow />
        </div>

        <div className="mx-auto mt-6 grid max-w-5xl items-center gap-6 lg:grid-cols-[280px_1fr_280px] min-[1400px]:flex min-[1400px]:justify-center">
          <div className="text-center lg:text-left min-[1400px]:hidden">
            <p className="text-base font-semibold text-lime">
              {comoFunciona.contraste.esquerda.title}
            </p>
            <p className="mt-1 text-sm text-zinc-400">{comoFunciona.contraste.esquerda.text}</p>
          </div>

          <div className="text-center">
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

          <div className="text-center lg:text-right min-[1400px]:hidden">
            <p className="text-base font-semibold text-lime">
              {comoFunciona.contraste.direita.title}
            </p>
            <p className="mt-1 text-sm text-zinc-400">{comoFunciona.contraste.direita.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
