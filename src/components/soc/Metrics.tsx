import { Activity, BriefcaseBusiness, Fingerprint } from 'lucide-react';
import type { Snapshot } from '../../types';
import { useCountUp } from '../../hooks/useCountUp';

const fields = [
  {
    key: 'propagation',
    label: 'Propagación',
    icon: Activity,
    tone: 'red',
    hint: 'Expansión y exposición actual',
    better: -1,
  },
  {
    key: 'impact',
    label: 'Impacto operativo',
    icon: BriefcaseBusiness,
    tone: 'amber',
    hint: 'Interrupción del negocio',
    better: -1,
  },
  {
    key: 'evidence',
    label: 'Preservación',
    icon: Fingerprint,
    tone: 'green',
    hint: 'Calidad de la evidencia conservada',
    better: 1,
  },
] as const;

type Key = (typeof fields)[number]['key'];

function Metric({
  field,
  value,
  before,
  stamp,
}: {
  field: (typeof fields)[number];
  value: number;
  before?: number;
  stamp: number;
}) {
  const { label, icon: Icon, tone, hint, better } = field;
  const shown = Math.round(useCountUp(value, { from: before }));
  const delta = before === undefined ? 0 : value - before;
  const good = delta * better > 0;
  return (
    <section className={`metric ${tone}`}>
      <div className="metric-top">
        <span>{label}</span>
        <Icon size={18} />
      </div>
      <div className="metric-value">
        {shown}
        <span>/100</span>
        {delta !== 0 && (
          <em key={stamp} className={`delta ${good ? 'is-good' : 'is-bad'}`}>
            {delta > 0 ? '+' : '−'}
            {Math.abs(delta)}
          </em>
        )}
      </div>
      <div
        className="meter"
        role="meter"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <i style={{ transform: `scaleX(${value / 100})` }} />
      </div>
      <p>{hint}</p>
    </section>
  );
}

/** Indicadores con el cambio de la última decisión: el número cuenta y la barra se desliza. */
export function Metrics({ state, previous }: { state: Snapshot; previous?: Snapshot }) {
  return (
    <div className="metrics">
      {fields.map(f => (
        <Metric
          key={f.key}
          field={f}
          value={state.metrics[f.key as Key]}
          before={previous?.metrics[f.key as Key]}
          stamp={state.decisions}
        />
      ))}
    </div>
  );
}
