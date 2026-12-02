import { MERVA_SYMBOL_PATH, MERVA_SYMBOL_VIEWBOX } from '@/lib/brand';

/** Profundidade da extrusão (camadas) e deslocamento por camada. */
const DEPTH = 34;
const STEP_X = -1.1;
const STEP_Y = 1.5;
const layers = Array.from({ length: DEPTH }, (_, i) => DEPTH - i);

const pad = 80;
const { width, height } = MERVA_SYMBOL_VIEWBOX;
const viewBox = `${-pad + DEPTH * STEP_X} ${-pad} ${width + pad * 2 - DEPTH * STEP_X} ${height + pad * 2 + DEPTH * STEP_Y}`;

/**
 * Símbolo MERVA com volume: extrusão em camadas SVG + face frontal com o degradê oficial.
 * Decorativo (aria-hidden). Sem imagens externas.
 */
export function MervaSymbol3D({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <path id="merva-shape" d={MERVA_SYMBOL_PATH} />
        <linearGradient
          id="merva-face"
          x1="0"
          y1={height}
          x2={width}
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#0A5A4B" />
          <stop offset="0.5" stopColor="#5FAA4A" />
          <stop offset="1" stopColor="#B4F84C" />
        </linearGradient>
        <linearGradient
          id="merva-side"
          x1="0"
          y1={height}
          x2={width}
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#021c16" />
          <stop offset="0.55" stopColor="#14401f" />
          <stop offset="1" stopColor="#3f7a1c" />
        </linearGradient>
        <linearGradient id="merva-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="merva-shadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="-10" dy="40" stdDeviation="30" floodColor="#000" floodOpacity="0.7" />
        </filter>
      </defs>

      <g filter="url(#merva-shadow)">
        {/* Laterais: camadas do fundo para a frente */}
        {layers.map((i) => (
          <use
            key={i}
            href="#merva-shape"
            fill="url(#merva-side)"
            transform={`translate(${i * STEP_X} ${i * STEP_Y})`}
          />
        ))}
        {/* Aresta iluminada logo atrás da face */}
        <use
          href="#merva-shape"
          fill="#B4F84C"
          opacity="0.35"
          transform={`translate(${STEP_X} ${STEP_Y})`}
        />
        {/* Face frontal com degradê oficial + brilho superior */}
        <use href="#merva-shape" fill="url(#merva-face)" />
        <use href="#merva-shape" fill="url(#merva-sheen)" />
        <use
          href="#merva-shape"
          fill="none"
          stroke="#D9FF9A"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}
