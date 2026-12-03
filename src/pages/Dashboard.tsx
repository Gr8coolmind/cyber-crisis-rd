import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useSimulation } from '../store/simulationStore';
import { PageHeading, EmptySession, Badge } from '../components/ui/Primitives';
import { Metrics } from '../components/soc/Metrics';
import { EvolutionChart } from '../components/soc/EvolutionChart';
import { Topology } from '../components/soc/Topology';
import { Timeline } from '../components/soc/Timeline';
import { DecisionPanel } from '../components/simulation/DecisionPanel';
import { AssistantPanel } from '../components/assistant/AssistantPanel';
import { firstName } from '../utils/name';
export default function Dashboard() {
  const session = useSimulation(s => s.session);
  if (!session) return <EmptySession />;
  const state = session.current;
  const name = firstName(session.alias);
  const count = (v: string) => Object.values(state.assets).filter(x => x === v).length;
  const critical = state.metrics.propagation >= 65 || state.metrics.impact >= 75;
  return (
    <>
      <PageHeading
        title={name ? `${name}, el incidente es tuyo` : 'Vista del incidente'}
        description="Quisqueya Digital · Ransomware · Santiago de los Caballeros"
        action={
          <Badge tone={critical ? 'red' : 'amber'}>
            Severidad {critical ? 'crítica' : 'alta'} · {state.status}
          </Badge>
        }
      />
      <Metrics state={state} previous={session.history.at(-1)?.before} />
      <div className="stat-strip">
        <div>
          <strong>{count('comprometido')}</strong>
          <span>comprometidos ahora</span>
        </div>
        <div>
          <strong>{count('aislado')}</strong>
          <span>aislados</span>
        </div>
        <div>
          <strong>{count('operativo') + count('recuperado')}</strong>
          <span>operativos / recuperados</span>
        </div>
        <div>
          <strong>{state.affected.length}</strong>
          <span>afectados históricamente</span>
        </div>
        <Link to="/evidencias">
          <strong>
            {state.available.length}
            <ArrowUpRight size={17} />
          </strong>
          <span>evidencias disponibles</span>
        </Link>
      </div>
      <div className="soc-grid">
        <div className="stack">
          <EvolutionChart session={session} />
          <Topology state={state} />
          <Timeline session={session} />
        </div>
        <div className="stack">
          <DecisionPanel key={state.situation} />
          <AssistantPanel />
        </div>
      </div>
    </>
  );
}
