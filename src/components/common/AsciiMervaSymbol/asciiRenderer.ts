import { MERVA_SYMBOL_POINTS, MERVA_SYMBOL_VIEWBOX } from '@/lib/brand';

/** Grade de caracteres (colunas × linhas). */
export const COLS = 110;
export const ROWS = 44;

/** Do mais escuro ao mais claro. */
const SHADES = '.,-~:;=!*#$@';

const DEPTH = 0.16; // meia espessura da peça
const STEP = 0.014; // densidade da amostragem (menor = mais denso)
const CAM_DISTANCE = 3.2;
const K = 160; // escala da projeção
const TILT_X = -0.28; // leve inclinação para mostrar a lateral

interface Sample {
  x: number;
  y: number;
  z: number;
  nx: number;
  ny: number;
  nz: number;
}

// Contorno normalizado: centro em 0, largura -1..1.
const half = MERVA_SYMBOL_VIEWBOX.width / 2;
const poly = MERVA_SYMBOL_POINTS.map(
  ([px, py]) => [(px - half) / half, (py - MERVA_SYMBOL_VIEWBOX.height / 2) / half] as const,
);

function inside(x: number, y: number): boolean {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i];
    const b = poly[j];
    if (!a || !b) continue;
    if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) {
      hit = !hit;
    }
  }
  return hit;
}

/** Pontos da superfície (faces frontal/traseira + laterais), calculados uma vez. */
function buildSamples(): Sample[] {
  const samples: Sample[] = [];
  const ys = poly.map((p) => p[1]);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  for (let x = -1; x <= 1; x += STEP) {
    for (let y = minY; y <= maxY; y += STEP) {
      if (!inside(x, y)) continue;
      samples.push({ x, y, z: -DEPTH, nx: 0, ny: 0, nz: -1 });
      samples.push({ x, y, z: DEPTH, nx: 0, ny: 0, nz: 1 });
    }
  }

  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    if (!a || !b) continue;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy);
    const nx = dy / len;
    const ny = -dx / len;
    for (let t = 0; t <= len; t += STEP) {
      for (let z = -DEPTH; z <= DEPTH; z += STEP) {
        samples.push({ x: a[0] + (dx * t) / len, y: a[1] + (dy * t) / len, z, nx, ny, nz: 0 });
      }
    }
  }
  return samples;
}

const samples = buildSamples();
const zbuf = new Float32Array(COLS * ROWS);
const chars: string[] = new Array<string>(COLS * ROWS);

// Luz vinda de cima/esquerda/frente.
const L = (() => {
  const v = [-0.4, -0.6, -0.7];
  const n = Math.hypot(v[0] ?? 0, v[1] ?? 0, v[2] ?? 0);
  return v.map((c) => c / n) as [number, number, number];
})();

/** Desenha um quadro com rotação `angle` (eixo Y) e devolve o texto. */
export function renderFrame(angle: number): string {
  zbuf.fill(0);
  chars.fill(' ');
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const cosT = Math.cos(TILT_X);
  const sinT = Math.sin(TILT_X);

  for (const s of samples) {
    // Rotação em Y
    const x1 = s.x * cosA + s.z * sinA;
    const z1 = -s.x * sinA + s.z * cosA;
    const nx1 = s.nx * cosA + s.nz * sinA;
    const nz1 = -s.nx * sinA + s.nz * cosA;
    // Inclinação em X
    const y2 = s.y * cosT - z1 * sinT;
    const z2 = s.y * sinT + z1 * cosT;
    const ny2 = s.ny * cosT - nz1 * sinT;
    const nz2 = s.ny * sinT + nz1 * cosT;

    const ooz = 1 / (z2 + CAM_DISTANCE);
    // Caracteres têm ~metade da largura da altura: linhas usam metade da escala.
    const col = Math.floor(COLS / 2 + K * ooz * x1);
    const row = Math.floor(ROWS / 2 + K * 0.5 * ooz * y2);
    if (col < 0 || col >= COLS || row < 0 || row >= ROWS) continue;

    const idx = col + row * COLS;
    if (ooz <= (zbuf[idx] ?? 0)) continue;
    zbuf[idx] = ooz;

    // Normal virada para a câmera (lado de trás também recebe luz).
    const sign = nz2 > 0 ? -1 : 1;
    const lum = sign * (nx1 * L[0] + ny2 * L[1] + nz2 * L[2]);
    const shade = Math.max(
      0,
      Math.min(SHADES.length - 1, Math.round((lum * 0.5 + 0.5) * (SHADES.length - 1))),
    );
    chars[idx] = SHADES[shade] ?? '.';
  }

  let out = '';
  for (let r = 0; r < ROWS; r++) {
    out += chars.slice(r * COLS, (r + 1) * COLS).join('') + '\n';
  }
  return out;
}
