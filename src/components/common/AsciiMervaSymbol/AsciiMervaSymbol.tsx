import { useEffect, useRef } from 'react';
import { COLS, ROWS, renderFrame } from './asciiRenderer';

const SPEED = 0.5; // radianos por segundo
const FPS = 30;
const STATIC_ANGLE = -0.45;

/**
 * Símbolo MERVA em 3D desenhado com caracteres, girando no eixo Y.
 * Decorativo (aria-hidden). Atualiza só o texto de um <pre> (sem um elemento por caractere),
 * pausa fora da tela e fica parado com prefers-reduced-motion.
 */
export function AsciiMervaSymbol({ className = '' }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const preRef = useRef<HTMLPreElement>(null);

  // Ajusta o tamanho da fonte para a grade caber no contêiner.
  useEffect(() => {
    const wrap = wrapRef.current;
    const pre = preRef.current;
    if (!wrap || !pre || typeof ResizeObserver === 'undefined') return;
    const fit = () => {
      const { width, height } = wrap.getBoundingClientRect();
      const size = Math.min(width / (COLS * 0.6), height / ROWS);
      pre.style.fontSize = `${Math.max(4, size)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const pre = preRef.current;
    if (!pre) return;

    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    pre.textContent = renderFrame(STATIC_ANGLE);
    if (reduced || typeof requestAnimationFrame === 'undefined') return;

    let visible = true;
    let raf = 0;
    let last = 0;
    let angle = STATIC_ANGLE;

    const io =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry?.isIntersecting ?? true;
          });
    io?.observe(pre);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) {
        last = now;
        return;
      }
      const dt = now - last;
      if (dt < 1000 / FPS) return;
      angle += (SPEED * Math.min(dt, 100)) / 1000;
      last = now;
      pre.textContent = renderFrame(angle);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`flex items-center justify-center ${className}`}
    >
      <pre
        ref={preRef}
        className="ascii-merva m-0 font-mono leading-none font-bold whitespace-pre select-none"
      />
    </div>
  );
}
