import { ArrowRight } from 'lucide-react';
import { MervaSymbol3D } from '@/components/common/MervaSymbol3D/MervaSymbol3D';
import { hero } from '@/content/hero';
import { buildDiagnosticoMailto } from '@/lib/contact';

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="hero relative isolate flex min-h-[max(640px,100svh)] items-center overflow-hidden pt-(--spacing-nav)"
    >
      {/* Iluminação de fundo: da direita e de baixo */}
      <div aria-hidden="true" className="hero-light pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-6 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-8 lg:py-16">
        <div className="relative z-10 max-w-[620px]">
          <h1
            id="hero-title"
            className="hero-in font-display text-[clamp(2.5rem,1.75rem+3.333vw,4.75rem)] leading-[1.05] font-extrabold tracking-[-0.03em] text-white"
          >
            {hero.titleLines.map((line) => (
              <span key={line} className="lg:block">
                {line}{' '}
              </span>
            ))}
            <span className="block bg-linear-to-r from-green-mid to-lime bg-clip-text text-transparent">
              {hero.titleHighlight}
            </span>
          </h1>

          <p className="hero-in hero-in-2 mt-5 max-w-[30ch] text-lg leading-relaxed text-muted lg:text-xl">
            {hero.subtitle}
          </p>

          <div className="hero-in hero-in-3 mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={buildDiagnosticoMailto()}
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-linear-to-r from-green-mid to-lime px-7 text-base font-semibold text-bg shadow-[0_10px_40px_-10px_rgb(180_248_76/0.6)] transition-shadow hover:shadow-[0_12px_48px_-8px_rgb(180_248_76/0.8)]"
            >
              {hero.primaryCta}
              <ArrowRight
                aria-hidden="true"
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="group inline-flex min-h-11 items-center gap-3 text-base font-medium text-white"
            >
              {hero.secondaryCta.label}
              <span
                aria-hidden="true"
                className="h-px w-6 bg-lime transition-all group-hover:w-10"
              />
            </a>
          </div>
        </div>

        {/* Visual 3D: no fluxo no mobile; ancorado à direita no desktop */}
        <div
          aria-hidden="true"
          className="hero-visual relative mx-auto h-[300px] w-full max-w-[440px] lg:absolute lg:right-[-12vw] lg:bottom-[-16%] lg:h-[110%] lg:w-[68vw] lg:max-w-[1400px]"
        >
          <div className="hero-glow absolute inset-[10%_5%_0_10%] rounded-full" />
          <div className="hero-floor absolute right-[5%] bottom-[2%] left-[5%] h-[22%] rounded-[50%]" />
          <div className="hero-float absolute inset-0">
            <MervaSymbol3D className="hero-symbol h-full w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
