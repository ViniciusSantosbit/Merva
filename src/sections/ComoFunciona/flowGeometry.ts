export interface Point {
  x: number;
  y: number;
}

export interface FlowPath {
  id: string;
  d: string;
  start: Point;
  end: Point;
}

/**
 * Caminho ortogonal com cantos chanfrados a 45° (estilo circuito).
 * Sai horizontal do card, sobe/desce numa "barra" e entra horizontal no hub.
 */
export function buildFlowPath(from: Point, to: Point, chamfer = 14, busRatio = 0.5): string {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (Math.abs(dy) < 1) return `M ${from.x} ${from.y} H ${to.x}`;

  const dir = Math.sign(dx) || 1;
  const sy = Math.sign(dy);
  // Chanfro limitado para nunca passar da metade do trecho disponível.
  const c = Math.min(chamfer, Math.abs(dy) / 2, (Math.abs(dx) * busRatio) / 2);
  const bus = from.x + dir * Math.abs(dx) * busRatio;

  return [
    `M ${from.x} ${from.y}`,
    `H ${bus - dir * c}`,
    `L ${bus} ${from.y + sy * c}`,
    `V ${to.y - sy * c}`,
    `L ${bus + dir * c} ${to.y}`,
    `H ${to.x}`,
  ].join(' ');
}
