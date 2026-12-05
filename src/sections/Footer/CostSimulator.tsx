import { useId, useState } from 'react';
import { footerContent } from '@/content/footer';
import { formatBRL, formatHours, simulateCost } from '@/lib/costSimulation';

const { simulador: t } = footerContent;

export function CostSimulator() {
  const baseId = useId();
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(t.fields.map((field) => [field.id, String(field.initial)])),
  );

  const num = (id: string) => Number(values[id]?.replace(',', '.') ?? 0);
  const result = simulateCost({
    people: num('people'),
    hoursPerWeek: num('hoursPerWeek'),
    hourlyCost: num('hourlyCost'),
  });

  return (
    <div className="footer-sim" role="group" aria-labelledby={`${baseId}-title`}>
      <div className="footer-sim-head">
        <p id={`${baseId}-title`}>{t.title}</p>
        <span className="footer-sim-badge">{t.badge}</span>
      </div>

      <div className="footer-sim-fields">
        {t.fields.map((field) => (
          <label key={field.id} htmlFor={`${baseId}-${field.id}`}>
            <span>{field.label}</span>
            <span className="footer-sim-input">
              {field.prefix && <span aria-hidden="true">{field.prefix}</span>}
              <input
                id={`${baseId}-${field.id}`}
                type="number"
                inputMode="decimal"
                min={0}
                max={field.max}
                step={field.step}
                value={values[field.id]}
                onChange={(event) =>
                  setValues((prev) => ({ ...prev, [field.id]: event.target.value }))
                }
              />
            </span>
          </label>
        ))}
      </div>

      <div className="footer-sim-result" aria-live="polite">
        <div className="footer-sim-main">
          <span>{t.perMonth}</span>
          <strong>{formatBRL(result.costPerMonth)}</strong>
        </div>
        <div className="footer-sim-main">
          <span>{t.perYear}</span>
          <strong>{formatBRL(result.costPerYear)}</strong>
        </div>
        <p>
          {t.hoursLead} <strong>{formatHours(result.hoursPerYear)}</strong> {t.hoursTail}
        </p>
      </div>

      <small className="footer-sim-note">{t.note}</small>
    </div>
  );
}
