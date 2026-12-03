import { useSimulation } from '../store/simulationStore';
import { EmptySession, PageHeading } from '../components/ui/Primitives';
import { Metrics } from '../components/soc/Metrics';
import { DecisionPanel } from '../components/simulation/DecisionPanel';
import { Timeline } from '../components/soc/Timeline';
export default function Simulation() {
  const session = useSimulation(s => s.session);
  if (!session) return <EmptySession />;
  return (
    <>
      <PageHeading
        eyebrow="SIMULACIÓN / MESA DE RESPUESTA"
        title="Cada intervención deja una huella"
        description="Investiga, decide y registra tu justificación. El reloj es narrativo; no hay penalización por leer."
      />
      <Metrics state={session.current} />
      <div className="two-grid">
        <DecisionPanel key={session.current.situation} />
        <Timeline session={session} />
      </div>
    </>
  );
}
