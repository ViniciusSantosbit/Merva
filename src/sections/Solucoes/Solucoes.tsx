import {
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
import { SolucaoMorphCard } from './SolucaoMorphCard';

const ICONS: Record<
  SolucaoIcon,
  ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }>
> = {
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
      className="relative -scroll-mt-[88px] px-4 pt-20 pb-6 lg:-scroll-mt-[155px] lg:pt-28 lg:pb-8"
    >
      <div className="container-site">
        <p className="inline-block border border-lime px-4 py-2 text-xs font-semibold tracking-[0.25em] text-lime uppercase">
          {solucoes.eyebrow}
        </p>
        <h2
          id="solucoes-title"
          className="mt-3 max-w-[26ch] font-display text-[clamp(1.6rem,1.15rem+1.8vw,2.6rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-white"
        >
          {solucoes.title}
        </h2>
        <p className="mt-4 max-w-[52ch] text-lg text-muted">{solucoes.subtitle}</p>

        <ul className="mt-10 mx-auto grid max-w-6xl gap-4 md:grid-cols-2 xl:grid-cols-3">
          {solucoes.cards.map((card) => (
            <li key={card.id} className="min-w-0">
              <SolucaoMorphCard
                id={card.id}
                title={card.title}
                manual={card.manual}
                manualLabel={solucoes.manualLabel}
                merva={card.merva}
                mervaLabel={solucoes.mervaLabel}
                moreLabel={solucoes.moreLabel}
                badge={'emBreve' in card && card.emBreve ? solucoes.emBreveLabel : undefined}
                image={card.image}
                Icon={ICONS[card.icon]}
                onOpenDetails={() => setOpenId(card.id)}
              />
            </li>
          ))}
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
