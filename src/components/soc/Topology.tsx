import type { Snapshot } from '../../types';
import { Panel, Badge } from '../ui/Primitives';
import { RadarMap } from './RadarMap';
export function Topology({ state }: {
    state: Snapshot;
}) { return <Panel title="Mapa de la red" tag={<Badge>9 activos principales</Badge>}><p className="muted small">Red lógica simulada · FW-CORE conecta estaciones y servidores. Los enlaces aislados no tienen tráfico.</p><RadarMap assets={state.assets}/></Panel>; }
