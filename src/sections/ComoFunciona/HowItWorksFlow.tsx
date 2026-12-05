import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { comoFunciona } from '@/content/comoFunciona';
import { FlowConnectorLines } from './FlowConnectorLines';
import { FlowNodeCard, type Etapa } from './FlowNodeCard';
import { buildFlowPath, type FlowPath } from './flowGeometry';
import { MervaCenterHub } from './MervaCenterHub';

const LEAVE_DELAY_MS = 90;
/** Onde cada linha se encosta na lateral do hub (evita sobrepor as trilhas). */
const HUB_OFFSETS = [-18, 0, 18] as const;

const left = comoFunciona.etapas.slice(0, 3);
const right = comoFunciona.etapas.slice(3);
const GROW = ['down', 'down', 'up'] as const;

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return reduced;
}

/** Diagrama do desktop: 3 cards, hub com a logo, 3 cards. */
function DesktopFlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<FlowPath[]>([]);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [activeId, setActiveId] = useState<string | null>(null);
  const leaveTimer = useRef<number | undefined>(undefined);
  const reduced = usePrefersReducedMotion();

  const activate = useCallback((id: string) => {
    window.clearTimeout(leaveTimer.current);
    setActiveId(id);
  }, []);
  // Pequeno atraso ao sair: evita "piscar" ao cruzar a borda entre dois cards.
  const deactivate = useCallback(() => {
    window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => setActiveId(null), LEAVE_DELAY_MS);
  }, []);
  useEffect(() => () => window.clearTimeout(leaveTimer.current), []);

  const measure = useCallback(() => {
    const container = containerRef.current;
    const hub = hubRef.current;
    if (!container || !hub) return;
    const origin = container.getBoundingClientRect();
    const hubRect = hub.getBoundingClientRect();
    const hubY = hubRect.top + hubRect.height / 2 - origin.top;

    const next: FlowPath[] = [];
    const build = (etapas: readonly Etapa[], side: 'left' | 'right') => {
      etapas.forEach((etapa, i) => {
        const slot = container.querySelector<HTMLElement>(`[data-flow-slot="${etapa.id}"]`);
        if (!slot) return;
        const r = slot.getBoundingClientRect();
        const start = {
          x: (side === 'left' ? r.right : r.left) - origin.left,
          y: r.top + r.height / 2 - origin.top,
        };
        const end = {
          x: (side === 'left' ? hubRect.left : hubRect.right) - origin.left,
          y: hubY + (HUB_OFFSETS[i] ?? 0),
        };
        next.push({ id: etapa.id, d: buildFlowPath(start, end), start, end });
      });
    };
    build(left, 'left');
    build(right, 'right');
    setPaths(next);
    setSize({ width: origin.width, height: origin.height });
  }, []);

  useLayoutEffect(() => {
    measure();
    const container = containerRef.current;
    const observer =
      typeof ResizeObserver === 'undefined' || !container ? null : new ResizeObserver(measure);
    if (container) observer?.observe(container);
    return () => observer?.disconnect();
  }, [measure]);

  return (
    <div
      ref={containerRef}
      className="flow-grid relative mx-auto hidden h-[400px] max-w-5xl grid-cols-[280px_1fr_280px] items-center lg:grid"
    >
      <FlowConnectorLines
        paths={paths}
        activeId={activeId}
        width={size.width}
        height={size.height}
        hubRef={hubRef}
        animate={!reduced}
      />

      <ol className="relative z-10 flex h-full flex-col justify-between" start={1}>
        {left.map((etapa, i) => (
          <li key={etapa.id}>
            <FlowNodeCard
              etapa={etapa}
              number={i + 1}
              grow={GROW[i] ?? 'down'}
              active={activeId === etapa.id}
              onActivate={activate}
              onDeactivate={deactivate}
            />
          </li>
        ))}
      </ol>

      <div className="relative z-10 flex justify-center">
        <MervaCenterHub ref={hubRef} />
      </div>

      <ol className="relative z-10 flex h-full flex-col justify-between" start={4}>
        {right.map((etapa, i) => (
          <li key={etapa.id}>
            <FlowNodeCard
              etapa={etapa}
              number={i + 4}
              grow={GROW[i] ?? 'down'}
              active={activeId === etapa.id}
              onActivate={activate}
              onDeactivate={deactivate}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Celular e tablet: hub no topo e etapas em coluna, com a trilha vertical. */
function MobileFlow() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center lg:hidden">
      <MervaCenterHub size="sm" />
      <ol className="flow-rail relative mt-8 w-full space-y-4 pl-8">
        {comoFunciona.etapas.map((etapa, index) => (
          <li key={etapa.id} className="relative rounded-2xl border border-line bg-surface/70 p-4">
            <span
              aria-hidden="true"
              className="absolute top-6 -left-[26px] size-3 rounded-full border border-white/35 bg-surface"
            />
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-lg font-semibold text-white">{etapa.title}</h3>
              <span aria-hidden="true" className="text-xs font-semibold text-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <p className="mt-2 text-sm text-muted">{etapa.text}</p>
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
          </li>
        ))}
      </ol>
    </div>
  );
}

export function HowItWorksFlow() {
  return (
    <>
      <DesktopFlow />
      <MobileFlow />
    </>
  );
}
