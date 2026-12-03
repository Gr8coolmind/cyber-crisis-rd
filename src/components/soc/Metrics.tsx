import { Activity, BriefcaseBusiness, Fingerprint } from 'lucide-react';
import type { Snapshot } from '../../types';
const fields = [
  {
    key: 'propagation',
    label: 'Propagación',
    icon: Activity,
    tone: 'red',
    hint: 'Expansión y exposición actual',
  },
  {
    key: 'impact',
    label: 'Impacto operativo',
    icon: BriefcaseBusiness,
    tone: 'amber',
    hint: 'Interrupción del negocio',
  },
  {
    key: 'evidence',
    label: 'Preservación',
    icon: Fingerprint,
    tone: 'green',
    hint: 'Calidad de la evidencia conservada',
  },
] as const;
export function Metrics({ state }: { state: Snapshot }) {
  return (
    <div className="metrics">
      {fields.map(({ key, label, icon: Icon, tone, hint }) => (
        <section className={`metric ${tone}`} key={key}>
          <div className="metric-top">
            <span>{label}</span>
            <Icon size={18} />
          </div>
          <div className="metric-value">
            {state.metrics[key]}
            <span>/100</span>
          </div>
          <div
            className="meter"
            role="meter"
            aria-label={label}
            aria-valuenow={state.metrics[key]}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <i style={{ width: `${state.metrics[key]}%` }} />
          </div>
          <p>{hint}</p>
        </section>
      ))}
    </div>
  );
}
