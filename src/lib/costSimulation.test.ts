import { describe, expect, it } from 'vitest';
import { simulateCost, WEEKS_PER_MONTH } from './costSimulation';

describe('simulateCost', () => {
  it('multiplica pessoas, horas por semana, semanas por mês e custo da hora', () => {
    const result = simulateCost({ people: 5, hoursPerWeek: 10, hourlyCost: 40 });
    expect(result.hoursPerMonth).toBeCloseTo(50 * WEEKS_PER_MONTH);
    expect(result.costPerMonth).toBeCloseTo(50 * WEEKS_PER_MONTH * 40);
    expect(result.costPerYear).toBeCloseTo(result.costPerMonth * 12);
    expect(result.hoursPerYear).toBeCloseTo(result.hoursPerMonth * 12);
  });

  it('trata valores inválidos ou negativos como zero', () => {
    const result = simulateCost({ people: Number.NaN, hoursPerWeek: -3, hourlyCost: 40 });
    expect(result.costPerYear).toBe(0);
    expect(result.hoursPerYear).toBe(0);
  });
});
