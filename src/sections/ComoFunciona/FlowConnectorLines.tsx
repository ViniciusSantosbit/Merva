import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import type { FlowPath } from './flowGeometry';

interface FlowConnectorLinesProps {
  paths: readonly FlowPath[];
  activeId: string | null;
  width: number;
  height: number;
  /** Elemento do hub: recebe `--glow` (0 a 1) quando um pulso chega. */
  hubRef: RefObject<HTMLDivElement | null>;
  animate: boolean;
}

const PERIOD_MS = 3200;
const STAGGER = 0.17;
const ACTIVE_SPEED = 2.2;
const ARRIVE_AT = 0.96;
/** Cauda do pulso: distância (em fração do caminho) e raio de cada ponto. */
const TRAIL = [
  { back: 0, r: 2.6, o: 1 },
  { back: 0.018, r: 2.1, o: 0.55 },
  { back: 0.036, r: 1.6, o: 0.3 },
  { back: 0.054, r: 1.1, o: 0.14 },
] as const;

/**
 * Trilhas SVG ligando cada card ao hub. Os pulsos são movidos por um único
 * requestAnimationFrame que só mexe em atributos de SVG (sem re-render do React).
 */
export function FlowConnectorLines({
  paths,
  activeId,
  width,
  height,
  hubRef,
  animate,
}: FlowConnectorLinesProps) {
  const pathEls = useRef<(SVGPathElement | null)[]>([]);
  const dotEls = useRef<(SVGCircleElement | null)[][]>([]);
  const activeRef = useRef<string | null>(activeId);

  useEffect(() => {
    activeRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    if (!animate || paths.length === 0) return;
    // Sem geometria de SVG (ex.: jsdom nos testes) não há o que animar.
    if (typeof pathEls.current[0]?.getTotalLength !== 'function') return;

    const lengths = paths.map((_, i) => pathEls.current[i]?.getTotalLength() ?? 0);
    const progress = paths.map((_, i) => (i * STAGGER) % 1);
    let glow = 0;
    let shownGlow = -1;
    let last = performance.now();
    let frame = 0;
    let visible = true;

    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              visible = entry?.isIntersecting ?? true;
              if (visible) {
                last = performance.now();
                frame = requestAnimationFrame(tick);
              }
            },
            { threshold: 0 },
          );
    const host = pathEls.current[0]?.ownerSVGElement ?? null;
    if (host) observer?.observe(host);

    function tick(now: number) {
      if (!visible) return;
      const dt = Math.min(now - last, 64);
      last = now;

      paths.forEach((path, i) => {
        const el = pathEls.current[i];
        const dots = dotEls.current[i];
        if (!el || !dots) return;
        const speed = activeRef.current === path.id ? ACTIVE_SPEED : 1;
        const before = progress[i] ?? 0;
        const after = before + (dt / PERIOD_MS) * speed;
        if (before < ARRIVE_AT && after >= ARRIVE_AT) {
          glow = Math.max(glow, activeRef.current === path.id ? 1 : 0.7);
        }
        progress[i] = after % 1;

        TRAIL.forEach((t, k) => {
          const dot = dots[k];
          if (!dot) return;
          const p = (progress[i] ?? 0) - t.back;
          if (p < 0) {
            dot.setAttribute('opacity', '0');
            return;
          }
          const pt = el.getPointAtLength(p * (lengths[i] ?? 0));
          dot.setAttribute('cx', pt.x.toFixed(1));
          dot.setAttribute('cy', pt.y.toFixed(1));
          dot.setAttribute('opacity', String(t.o));
        });
      });

      glow *= Math.pow(0.9, dt / 16);
      const rounded = Math.round(glow * 100) / 100;
      if (rounded !== shownGlow) {
        shownGlow = rounded;
        hubRef.current?.style.setProperty('--glow', String(rounded));
      }
      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    const hub = hubRef.current;
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      hub?.style.setProperty('--glow', '0');
    };
  }, [paths, animate, hubRef]);

  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="pointer-events-none absolute inset-0"
    >
      <defs>
        <filter id="flow-glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>

      {paths.map((path, i) => {
        const active = activeId === path.id;
        return (
          <g key={path.id}>
            <path
              ref={(el) => {
                pathEls.current[i] = el;
              }}
              d={path.d}
              fill="none"
              strokeWidth={active ? 1.5 : 1}
              className="transition-[stroke,opacity] duration-300"
              stroke={active ? '#b4f84c' : 'rgb(255 255 255 / 0.2)'}
              opacity={active ? 0.95 : 1}
            />
            {[path.start, path.end].map((pt, k) => (
              <circle
                key={k}
                cx={pt.x}
                cy={pt.y}
                r={3}
                fill={active ? '#b4f84c' : '#0b1210'}
                stroke={active ? '#b4f84c' : 'rgb(255 255 255 / 0.35)'}
                className="transition-[fill,stroke] duration-300"
              />
            ))}
            {animate &&
              TRAIL.map((t, k) => (
                <circle
                  key={k}
                  ref={(el) => {
                    const row = (dotEls.current[i] ??= []);
                    row[k] = el;
                  }}
                  r={t.r}
                  fill="#b4f84c"
                  opacity="0"
                  filter={k === 0 ? 'url(#flow-glow)' : undefined}
                />
              ))}
          </g>
        );
      })}
    </svg>
  );
}
