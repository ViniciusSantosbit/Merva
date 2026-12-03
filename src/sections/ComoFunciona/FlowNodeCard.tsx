import { Code2, LifeBuoy, MessagesSquare, Rocket, ShieldCheck, Workflow } from 'lucide-react';
import type { ComponentType } from 'react';
import { comoFunciona, type EtapaIcon } from '@/content/comoFunciona';

export type Etapa = (typeof comoFunciona.etapas)[number];

const ICONS: Record<EtapaIcon, ComponentType<{ size?: number; 'aria-hidden'?: boolean }>> = {
  diagnostico: MessagesSquare,
  mapeamento: Workflow,
  desenvolvimento: Code2,
  validacao: ShieldCheck,
  implantacao: Rocket,
  suporte: LifeBuoy,
};

interface FlowNodeCardProps {
  etapa: Etapa;
  number: number;
  /** Onde o card cresce ao abrir: o cabeçalho nunca sai do lugar. */
  grow: 'down' | 'up';
  active: boolean;
  onActivate: (id: string) => void;
  onDeactivate: () => void;
}

/**
 * Card do diagrama: compacto (ícone + título) e, ao passar o mouse ou focar,
 * revela descrição e benefícios. O espaço do slot é fixo, então os conectores
 * não se mexem quando o card abre.
 */
export function FlowNodeCard({
  etapa,
  number,
  grow,
  active,
  onActivate,
  onDeactivate,
}: FlowNodeCardProps) {
  const Icon = ICONS[etapa.icon];
  const anchor = grow === 'down' ? 'top-0 flex-col' : 'bottom-0 flex-col-reverse';

  return (
    <div className="relative h-14" data-flow-slot={etapa.id}>
      <div
        tabIndex={0}
        data-active={active}
        onPointerEnter={() => onActivate(etapa.id)}
        onPointerLeave={onDeactivate}
        onFocus={() => onActivate(etapa.id)}
        onBlur={onDeactivate}
        className={`group absolute inset-x-0 ${anchor} flex overflow-hidden rounded-2xl border border-line bg-surface outline-none transition-[border-color,box-shadow,background-color] duration-300 focus-visible:border-lime data-[active=true]:z-20 data-[active=true]:border-lime/60 data-[active=true]:bg-[#0d1613] data-[active=true]:shadow-[0_20px_60px_-20px_rgb(0_0_0/0.9)] motion-reduce:transition-none`}
      >
        <div className="flex h-14 shrink-0 items-center gap-3 px-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-lime/10 text-lime">
            <Icon size={18} aria-hidden={true} />
          </span>
          <h3 className="font-display text-base font-semibold text-white">{etapa.title}</h3>
          <span aria-hidden="true" className="ml-auto text-xs font-semibold text-muted">
            {String(number).padStart(2, '0')}
          </span>
        </div>

        {/* Corpo: 0fr -> 1fr anima a altura sem medir nada em JS. */}
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-data-[active=true]:grid-rows-[1fr] motion-reduce:transition-none">
          <div className="overflow-hidden">
            <div className="px-3 pt-1 pb-3">
              <p className="text-sm text-muted">{etapa.text}</p>
              <ul className="mt-3 space-y-2">
                {etapa.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-xs text-muted">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-3.5 shrink-0 items-center justify-center rounded-full bg-lime/20"
                    >
                      <span className="size-1.5 rounded-full bg-lime" />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
