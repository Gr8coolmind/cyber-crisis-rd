import { Server, Monitor, ShieldCheck } from 'lucide-react';
import type { Snapshot } from '../../types';
import { scenario } from '../../scenarios';
import { Panel, Badge } from '../ui/Primitives';
export function Topology({ state }: { state: Snapshot }) {
  return (
    <Panel title="Topología de infraestructura" tag={<Badge>9 activos principales</Badge>}>
      <p className="muted small">
        Red lógica simulada · FW-CORE conecta estaciones y servidores. Los enlaces aislados no tienen tráfico.
      </p>
      <div className="topology">
        <div className="network-root">
          <ShieldCheck size={23} />
          <strong>FW-CORE</strong>
          <Badge>{state.assets['FW-CORE']}</Badge>
        </div>
        <div className="network-assets">
          {scenario.infrastructure.assets
            .filter(a => a.id !== 'FW-CORE')
            .map(a => {
              const status = state.assets[a.id];
              const Icon = a.type === 'Servidor' ? Server : Monitor;
              return (
                <div key={a.id} className={`asset status-${status.replaceAll(' ', '-')}`}>
                  <Icon size={20} />
                  <strong>{a.id}</strong>
                  <span className="small muted">{a.department}</span>
                  <Badge>{status}</Badge>
                  <span className="small mono">{a.ip}</span>
                </div>
              );
            })}
        </div>
      </div>
      <ul className="legend" aria-label="Leyenda de estados">
        {['operativo', 'sospechoso', 'comprometido', 'aislado', 'en recuperación', 'recuperado'].map(s => (
          <li key={s} className={`legend-item status-${s.replaceAll(' ', '-')}`}>
            {s}
          </li>
        ))}
      </ul>
    </Panel>
  );
}
