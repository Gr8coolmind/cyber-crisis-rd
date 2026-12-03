import { useSimulation } from '../store/simulationStore';
import { EmptySession, PageHeading } from '../components/ui/Primitives';
import { AssistantPanel } from '../components/assistant/AssistantPanel';
export default function Assistant() {
  const session = useSimulation(s => s.session);
  return session ? (
    <>
      <PageHeading
        eyebrow="APOYO / APRENDIZAJE CONTEXTUAL"
        title="Consulta al asistente SOC"
        description="Pistas basadas en el estado actual, conceptos técnicos e interpretación de evidencias disponibles."
      />
      <div className="reading-width">
        <AssistantPanel />
      </div>
    </>
  ) : (
    <EmptySession />
  );
}
