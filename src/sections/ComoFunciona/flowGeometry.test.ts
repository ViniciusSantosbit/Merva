import { describe, expect, it } from 'vitest';
import { buildFlowPath } from './flowGeometry';

describe('buildFlowPath', () => {
  it('liga em linha reta quando os pontos estão na mesma altura', () => {
    expect(buildFlowPath({ x: 0, y: 50 }, { x: 200, y: 50 })).toBe('M 0 50 H 200');
  });

  it('desce com cantos chanfrados quando o destino está abaixo', () => {
    const d = buildFlowPath({ x: 0, y: 0 }, { x: 200, y: 100 }, 10);
    expect(d).toBe('M 0 0 H 90 L 100 10 V 90 L 110 100 H 200');
  });

  it('funciona da direita para a esquerda', () => {
    const d = buildFlowPath({ x: 200, y: 100 }, { x: 0, y: 0 }, 10);
    expect(d).toBe('M 200 100 H 110 L 100 90 V 10 L 90 0 H 0');
  });

  it('limita o chanfro quando há pouco espaço vertical', () => {
    const d = buildFlowPath({ x: 0, y: 0 }, { x: 200, y: 8 }, 20);
    expect(d).toContain('L 100 4');
  });
});
