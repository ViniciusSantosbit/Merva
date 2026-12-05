import { ArrowRight } from 'lucide-react';
import { AsciiMervaSymbol } from '@/components/common/AsciiMervaSymbol/AsciiMervaSymbol';
import { SocialLinks } from '@/components/common/SocialLinks/SocialLinks';
import { hero } from '@/content/hero';
import { buildDiagnosticoMailto } from '@/lib/contact';

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="hero relative isolate flex min-h-[max(640px,100svh)] items-center overflow-hidden pt-(--spacing-nav)"
    >
      {/* Imagem de fundo (arco de luz) tingida no verde da marca */}
      <img
        src="/hero/orbita.jpg"
        alt=""
        aria-hidden="true"
        width={3840}
        height={2152}
        decoding="async"
        fetchPriority="high"
        className="hero-bg pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
      />
      {/* Iluminação de fundo: da direita e de baixo */}
      <div aria-hidden="true" className="hero-light pointer-events-none absolute inset-0 -z-10" />

      <div className="container-site grid items-center gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pt-8 lg:pb-24">
        <div className="relative z-10 max-w-[680px] lg:translate-y-[55px]">
          <h1
            id="hero-title"
            className="hero-in font-display text-[clamp(2.5rem,1.75rem+3.333vw,4.75rem)] leading-[1.05] font-extrabold tracking-[-0.03em] text-white"
          >
            {hero.titleLines.map((line) => (
              <span
                key={line}
                className="font-serif text-[0.81em] font-normal tracking-[-0.02em] md:whitespace-nowrap md:block"
              >
                {line}{' '}
              </span>
            ))}
            <span className="block bg-linear-to-r from-green-mid to-lime bg-clip-text text-transparent">
              {hero.titleHighlight}
            </span>
          </h1>

          <p className="hero-in hero-in-2 mt-6 max-w-[46ch] text-base leading-relaxed text-muted lg:text-lg">
            {hero.subtitle}
          </p>

          <div className="hero-in hero-in-3 mt-8 flex flex-wrap lg:mt-10 items-start gap-x-8 gap-y-4">
            <div className="flex flex-col items-center gap-4">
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
              <SocialLinks />
            </div>
            <a
              href={hero.secondaryCta.href}
              className="group inline-flex min-h-12 items-center gap-3 text-base font-medium text-white"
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
          className="hero-visual relative mx-auto h-[300px] w-full max-w-[440px] md:h-[320px] md:max-w-[520px] lg:absolute lg:top-[9%] lg:right-0 lg:bottom-[12%] lg:translate-y-[100px] lg:left-[44%] lg:h-auto lg:w-auto lg:max-w-none"
        >
          <div className="hero-circle absolute top-1/2 left-1/2 aspect-square h-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
          <div className="hero-glow absolute inset-[10%_5%_0_10%] rounded-full" />
          <div className="hero-floor absolute right-[5%] bottom-[2%] left-[5%] h-[22%] rounded-[50%]" />
          <div className="hero-float absolute inset-0">
            <AsciiMervaSymbol className="h-full w-full" />
          </div>
        </div>
      </div>

      {/* Transição suave para a próxima seção (sem linha dura) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-40 bg-linear-to-b from-transparent to-bg"
      />
    </section>
  );
}
