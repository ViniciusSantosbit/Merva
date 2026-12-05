import { useState } from 'react';
import { faq } from '@/content/faq';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null);
  // A imagem segue a última pergunta aberta, para o painel nunca ficar vazio.
  const [imageId, setImageId] = useState<string>(faq.items[0]?.id ?? '');
  const [failed, setFailed] = useState<ReadonlySet<string>>(new Set());
  const ref = useScrollReveal();

  const toggle = (id: string) => {
    const next = openId === id ? null : id;
    setOpenId(next);
    if (next) setImageId(next);
  };

  return (
    <section
      ref={ref}
      id="faq"
      aria-labelledby="faq-title"
      className="relative -scroll-mt-[44px] bg-[#060606] px-4 py-16 lg:-scroll-mt-[60px] lg:py-20"
    >
      <div className="container-site">
        <div data-reveal>
          <p className="inline-block border border-lime px-4 py-2 text-xs font-semibold tracking-[0.25em] text-lime uppercase">
            {faq.eyebrow}
          </p>
          <h2
            id="faq-title"
            className="mt-3 max-w-[22ch] font-display text-[clamp(1.6rem,1.15rem+1.8vw,2.6rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-white"
          >
            {faq.title}
          </h2>
          <p className="mt-3 max-w-[46ch] text-base text-muted">{faq.subtitle}</p>
        </div>

        <div className="mt-7 grid items-start gap-10 lg:grid-cols-[44fr_56fr] lg:gap-12">
          <ol className="border-t border-line" data-reveal data-reveal-delay="1">
            {faq.items.map((item, index) => {
              const open = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;
              return (
                <li key={item.id} className="border-b border-line">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => toggle(item.id)}
                      className={`group flex w-full items-center gap-4 py-3.5 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime motion-reduce:transition-none ${open ? 'text-white' : 'text-white/45 hover:text-white/80'}`}
                    >
                      <span
                        className={`w-7 shrink-0 font-mono text-sm tabular-nums transition-colors ${open ? 'text-lime' : ''}`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1 font-display text-base font-bold">
                        {item.pergunta}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`relative size-4 shrink-0 ${open ? 'text-lime' : ''}`}
                      >
                        <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded bg-current" />
                        <span
                          className={`absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 rounded bg-current transition-transform duration-300 motion-reduce:transition-none ${open ? 'scale-y-0' : ''}`}
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    inert={!open}
                    className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out motion-reduce:transition-none ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-2.5 pb-5 pl-11 pr-6 text-sm text-muted">
                        {item.resposta.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                        {'fontes' in item && item.fontes && (
                          <p className="text-xs">
                            {faq.fontesLabel}:{' '}
                            {item.fontes.map((f, i) => (
                              <span key={f.href}>
                                {i > 0 && ' · '}
                                <a
                                  href={f.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-white underline underline-offset-4 hover:text-lime"
                                >
                                  {f.label}
                                </a>
                              </span>
                            ))}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div
            className="relative hidden h-[32rem] w-full overflow-hidden rounded-3xl border border-line bg-[radial-gradient(70%_60%_at_50%_55%,rgb(180_248_76/0.18),transparent_70%),linear-gradient(150deg,#0a5a4b_0%,#0d3b30_45%,#07140f_100%)] lg:block"
            data-reveal
            data-reveal-delay="2"
          >
            {/* Fallback: aparece se a foto não carregar. */}
            <span
              aria-hidden="true"
              className="absolute inset-0 grid place-items-center font-display text-5xl font-extrabold tracking-[0.2em] text-lime/30"
            >
              {faq.imagemFallback}
            </span>
            {faq.items.map((item) => {
              const img = faq.imagens[item.id];
              if (!img || failed.has(item.id)) return null;
              const active = item.id === imageId;
              return (
                <img
                  key={item.id}
                  src={img.src}
                  alt={active ? img.alt : ''}
                  aria-hidden={!active}
                  width={900}
                  height={1100}
                  loading="lazy"
                  decoding="async"
                  onError={() => setFailed((prev) => new Set(prev).add(item.id))}
                  className={`absolute inset-0 size-full object-cover transition-[opacity,transform,filter] duration-700 ease-out motion-reduce:transition-none ${active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
                  style={{
                    filter: `grayscale(0.25) brightness(0.7) contrast(1.05) blur(${active ? 0 : 8}px)`,
                  }}
                />
              );
            })}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(6_6_6/0.1)_0%,rgb(6_6_6/0)_40%,rgb(6_6_6/0.75)_100%)]" />
            <p className="absolute right-6 bottom-6 left-6 font-display text-xl font-bold text-white">
              {faq.items.find((i) => i.id === imageId)?.pergunta}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
