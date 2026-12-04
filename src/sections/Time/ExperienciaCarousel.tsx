import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react';
import { experienciaContent } from '@/content/experiencia';
import type { EmpresaAutorizada } from '@/types/content';

/**
 * Carrossel empilhado (lógica do "carousel-07"), sem biblioteca de animação:
 * mola em requestAnimationFrame. A empresa do centro fica nítida; as de trás, desfocadas.
 */
interface Config {
  distanceDivisor: number;
  velocityDivisor: number;
  sensitivity: number;
  xMultiplier: number;
  yMultiplier: number;
  rotationMultiplier: number;
  scaleReduction: number;
}

function getConfig(width: number): Config {
  if (width < 640)
    return {
      distanceDivisor: 120,
      velocityDivisor: 500,
      sensitivity: 180,
      xMultiplier: 90,
      yMultiplier: 20,
      rotationMultiplier: 8,
      scaleReduction: 0.06,
    };
  if (width < 1024)
    return {
      distanceDivisor: 160,
      velocityDivisor: 650,
      sensitivity: 220,
      xMultiplier: 130,
      yMultiplier: 30,
      rotationMultiplier: 10,
      scaleReduction: 0.09,
    };
  return {
    distanceDivisor: 200,
    velocityDivisor: 800,
    sensitivity: 250,
    xMultiplier: 170,
    yMultiplier: 40,
    rotationMultiplier: 12,
    scaleReduction: 0.12,
  };
}

/** Distância circular do card até o centro (negativo = à esquerda). */
function wrapOffset(index: number, progress: number, total: number): number {
  let diff = (index - progress) % total;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function prefersReducedMotion(): boolean {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function ExperienciaCarousel({ empresas }: { empresas: readonly EmpresaAutorizada[] }) {
  const total = empresas.length;
  const [progress, setProgress] = useState(0);
  const [width, setWidth] = useState(() =>
    typeof window === 'undefined' ? 1280 : window.innerWidth,
  );
  const progressRef = useRef(0);
  const velocityRef = useRef(0);
  const targetRef = useRef(0);
  const frameRef = useRef(0);
  const drag = useRef<{
    startX: number;
    lastX: number;
    lastT: number;
    start: number;
    v: number;
  } | null>(null);
  const config = getConfig(width);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const set = useCallback((value: number) => {
    progressRef.current = value;
    setProgress(value);
  }, []);

  /** Mola rápida e sem quique perceptível (rigidez 320, amortecimento 34). */
  const animateTo = useCallback(
    (target: number) => {
      targetRef.current = target;
      cancelAnimationFrame(frameRef.current);
      if (prefersReducedMotion()) {
        velocityRef.current = 0;
        set(target);
        return;
      }
      let last = performance.now();
      const step = (now: number) => {
        const dt = Math.min(0.032, (now - last) / 1000);
        last = now;
        const x = progressRef.current;
        const force = -320 * (x - targetRef.current) - 34 * velocityRef.current;
        velocityRef.current += force * dt;
        const next = x + velocityRef.current * dt;
        if (Math.abs(next - targetRef.current) < 0.001 && Math.abs(velocityRef.current) < 0.01) {
          velocityRef.current = 0;
          set(targetRef.current);
          return;
        }
        set(next);
        frameRef.current = requestAnimationFrame(step);
      };
      frameRef.current = requestAnimationFrame(step);
    },
    [set],
  );

  const go = (delta: number) => animateTo(Math.round(targetRef.current) + delta);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (total < 2) return;
    cancelAnimationFrame(frameRef.current);
    velocityRef.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      startX: event.clientX,
      lastX: event.clientX,
      lastT: event.timeStamp,
      start: progressRef.current,
      v: 0,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = event.clientX - d.lastX;
    const dt = Math.max(1, event.timeStamp - d.lastT);
    d.v = (dx / dt) * 1000;
    d.lastX = event.clientX;
    d.lastT = event.timeStamp;
    set(progressRef.current - dx / config.sensitivity);
  };

  const onPointerUp = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const distance = d.lastX - d.startX;
    const shift = clamp(
      Math.round(-distance / config.distanceDivisor - d.v / config.velocityDivisor),
      -3,
      3,
    );
    animateTo(Math.round(d.start) + shift);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(1);
    }
  };

  const active = ((Math.round(progress) % total) + total) % total;
  const multiple = total > 1;

  return (
    <div
      className="experiencia-carousel"
      role="region"
      aria-roledescription="carrossel"
      aria-label={experienciaContent.listLabel}
      onKeyDown={onKeyDown}
    >
      <div className="relative isolate mx-auto flex h-80 w-full max-w-7xl items-center justify-center overflow-hidden select-none sm:h-[28rem] lg:h-[32rem]">
        {multiple && (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[200] cursor-grab touch-pan-y active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          />
        )}

        {empresas.map((empresa, index) => {
          const o = multiple ? wrapOffset(index, progress, total) : 0;
          const abs = Math.abs(o);
          const edge = total / 2;
          // Com 2 empresas a de trás fica sempre na borda: mantém visível (desfocada) em vez de sumir.
          const opacity = total > 2 && abs > edge - 0.5 ? clamp((edge - abs) / 0.5, 0, 1) : 1;
          const style: CSSProperties = {
            transform: `translate3d(${o * config.xMultiplier}px, ${abs < 0.05 ? 0 : abs * config.yMultiplier}px, 0) rotate(${abs < 0.05 ? 0 : o * config.rotationMultiplier}deg) scale(${1 - abs * config.scaleReduction})`,
            opacity,
            zIndex: Math.round(100 - abs * 10),
            filter: abs < 0.02 ? 'none' : `blur(${Math.min(6, abs * 4).toFixed(2)}px)`,
          };
          const isActive = index === active;
          return (
            <article
              key={empresa.id}
              className="experiencia-card"
              style={style}
              aria-hidden={!isActive}
              aria-roledescription="slide"
              aria-label={`${index + 1} de ${total}: ${empresa.nome}`}
            >
              <img
                src={empresa.logoUrl}
                alt={empresa.textoAlternativo}
                width={empresa.logoLargura}
                height={empresa.logoAltura}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="experiencia-card-logo"
                style={{ width: `${empresa.logoEscala}%` }}
              />
              <div
                className="pointer-events-none absolute inset-0 bg-black"
                style={{ opacity: clamp(abs * 0.25, 0, 0.5) }}
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />
              <span className="experiencia-badge">{empresa.area}</span>
              <div
                className="absolute right-3 bottom-5 left-3 text-center drop-shadow-md sm:right-5 sm:bottom-8 sm:left-5 lg:right-6 lg:bottom-10 lg:left-6"
                style={{ opacity: clamp(1 - abs * 2, 0, 1) }}
              >
                <p className="font-display text-sm leading-tight font-bold text-white sm:text-lg lg:text-xl">
                  {empresa.nome}
                </p>
                {empresa.subtitulo && (
                  <p className="mt-1 text-xs font-medium text-muted sm:text-sm">
                    {empresa.subtitulo}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {total > 0 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            className="experiencia-arrow"
            aria-label={experienciaContent.previous}
            disabled={!multiple}
            onClick={() => go(-1)}
          >
            <ChevronLeft size={22} aria-hidden={true} />
          </button>
          <p className="min-w-12 text-sm text-muted tabular-nums" aria-live="polite">
            {active + 1} / {total}
          </p>
          <button
            type="button"
            className="experiencia-arrow"
            aria-label={experienciaContent.next}
            disabled={!multiple}
            onClick={() => go(1)}
          >
            <ChevronRight size={22} aria-hidden={true} />
          </button>
        </div>
      )}
    </div>
  );
}
