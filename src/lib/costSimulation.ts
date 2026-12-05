/** Semanas por mês: 52 semanas do ano ÷ 12 meses. */
export const WEEKS_PER_MONTH = 52 / 12;

export interface CostInput {
  people: number;
  hoursPerWeek: number;
  hourlyCost: number;
}

export interface CostResult {
  hoursPerMonth: number;
  hoursPerYear: number;
  costPerMonth: number;
  costPerYear: number;
}

function clean(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0;
}

/** Custo do trabalho manual repetitivo: pessoas × horas/semana × custo da hora. */
export function simulateCost({ people, hoursPerWeek, hourlyCost }: CostInput): CostResult {
  const hoursPerMonth = clean(people) * clean(hoursPerWeek) * WEEKS_PER_MONTH;
  const costPerMonth = hoursPerMonth * clean(hourlyCost);
  return {
    hoursPerMonth,
    hoursPerYear: hoursPerMonth * 12,
    costPerMonth,
    costPerYear: costPerMonth * 12,
  };
}

const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
});
const hours = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

export const formatBRL = (value: number): string => brl.format(value);
export const formatHours = (value: number): string => `${hours.format(value)} h`;
