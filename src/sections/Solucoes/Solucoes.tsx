import {
  ArrowRight,
  Cable,
  CalendarClock,
  Calculator,
  FileSpreadsheet,
  FolderOpen,
  ScanSearch,
  ShieldCheck,
} from 'lucide-react';
import { useCallback, useState, type ComponentType } from 'react';
import { solucoes, type SolucaoIcon } from '@/content/solucoes';
import { SolucaoModal } from './SolucaoModal';

const ICONS: Record<SolucaoIcon, ComponentType<{ size?: number; 'aria-hidden'?: boolean }>> = {
  notas: FileSpreadsheet,
  conciliacao: ScanSearch,
  documentos: FolderOpen,
  prazos: CalendarClock,
  reforma: Calculator,
  integracao: Cable,
};

export function Solucoes() {
  const [openId, setOpenId] = useState<string | null>(null);
  const close = useCallback(() => setOpenId(null), []);
  const openCard = solucoes.cards.find((card) => card.id === openId);

  return (
    <section
      id="solucoes"
      aria-labelledby="solucoes-title"
      className="relative -scroll-mt-[88px] px-4 py-20 lg:-scroll-mt-[155px] lg:py-28"
    >
      <div className="container-site">
        <p className="text-sm font-semibold tracking-widest text-lime uppercase">
          {solucoes.eyebrow}
        </p>
        <h2
          id="solucoes-title"
          className="mt-3 max-w-[22ch] font-display text-[clamp(2rem,1.4rem+2.4vw,3.5rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-white"
        >
          {solucoes.title}
        </h2>
        <p className="mt-4 max-w-[52ch] text-lg text-muted">{solucoes.subtitle}</p>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {solucoes.cards.map((card) => {
            const Icon = ICONS[card.icon];
            return (
              <li
                key={card.id}
                className="group rounded-3xl border border-line bg-surface/70 p-6 transition-colors hover:border-lime/40 lg:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-lime/10 text-lime">
                    <Icon size={20} aria-hidden={true} />
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">{card.title}</h3>
                  {'emBreve' in card && card.emBreve && (
                    <span className="ml-auto shrink-0 whitespace-nowrap rounded-full border border-lime/40 px-2.5 py-0.5 text-xs font-medium text-lime">
                      {solucoes.emBreveLabel}
                    </span>
                  )}
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold tracking-widest text-muted uppercase">
                    {solucoes.manualLabel}
                  </p>
                  <p className="mt-1 text-base text-muted line-through decoration-white/25">
                    {card.manual}
                  </p>
                </div>

                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setOpenId(card.id)}
                  className="group/more mt-5 flex w-full cursor-pointer gap-3 rounded-2xl border-t border-line pt-5 text-left"
                >
                  <ArrowRight
                    aria-hidden="true"
                    size={18}
                    className="mt-1 shrink-0 text-lime transition-transform group-hover/more:translate-x-1"
                  />
                  <span className="block">
                    <span className="block text-xs font-semibold tracking-widest text-lime uppercase">
                      {solucoes.mervaLabel}
                    </span>
                    <span className="mt-1 block text-base font-medium text-white">
                      {card.merva}
                    </span>
                    <span className="mt-2 inline-block text-sm text-lime underline-offset-4 group-hover/more:underline">
                      {solucoes.moreLabel}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <p className="flex items-start gap-2 text-xs text-muted">
            <ShieldCheck aria-hidden="true" size={15} className="mt-px shrink-0 text-lime" />
            {solucoes.humanNote}
          </p>
          <p className="text-xs text-muted">
            {solucoes.insight.text}{' '}
            <a
              href={solucoes.insight.sourceHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-4 hover:text-lime"
            >
              {solucoes.insight.sourceLabel}
            </a>
          </p>
        </div>
      </div>
      {openCard && <SolucaoModal card={openCard} onClose={close} />}
    </section>
  );
}
