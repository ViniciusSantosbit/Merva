import { planos } from '@/content/planos';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { PlanoCard } from './PlanoCard';
import './planos.css';

export function Planos() {
  const rootRef = useScrollReveal();
  const [titleBefore = '', titleAfter = ''] = planos.title.split('MERVA');
  const brand = 'MERVA';

  return (
    <section
      ref={rootRef}
      id="planos"
      aria-labelledby="planos-title"
      className="relative -scroll-mt-[20px] px-4 pt-10 pb-8 lg:-scroll-mt-[28px] lg:pt-12 lg:pb-10"
    >
      <div className="container-site">
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-block border border-white px-4 py-2 text-xs font-semibold tracking-[0.25em] text-white uppercase">
            {planos.eyebrow}
          </p>
          <h2
            id="planos-title"
            data-reveal
            className="mt-4 font-display text-[clamp(2rem,1.4rem+2.4vw,3.5rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-balance text-white"
          >
            {titleBefore}
            <span className="text-lime">{brand}</span>
            {titleAfter}
          </h2>
          <p
            data-reveal
            data-reveal-delay={90}
            className="mx-auto mt-4 max-w-[60ch] text-lg text-muted"
          >
            {planos.subtitle}
          </p>
        </div>

        <ul className="mx-auto mt-7 grid max-w-[88rem] items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
          {planos.items.map((plano, index) => (
            <PlanoCard key={plano.id} plano={plano} delay={index * 100} />
          ))}
        </ul>

        <p className="mx-auto mt-8 max-w-3xl text-center text-xs text-muted">{planos.note}</p>
      </div>
    </section>
  );
}
