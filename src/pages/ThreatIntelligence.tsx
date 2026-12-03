import { ExternalLink } from 'lucide-react';
import { scenario } from '../scenarios';
import { useSimulation } from '../store/simulationStore';
import { EmptySession, PageHeading, Panel, Badge } from '../components/ui/Primitives';
export default function ThreatIntelligence() {
  const session = useSimulation(s => s.session);
  if (!session) return <EmptySession />;
  return (
    <>
      <PageHeading
        eyebrow="INTELIGENCIA / MITRE ATT&CK"
        title="De la evidencia a la técnica"
        description="Una asociación describe comportamiento; no identifica automáticamente un actor ni una familia de ransomware."
      />
      <div className="stack">
        {scenario.techniques.map(t => {
          const ev = scenario.evidence.filter(
            e => e.technique === t.id && session.current.available.includes(e.id),
          );
          return (
            <Panel key={t.id} title={`${t.id} · ${t.name}`} tag={<Badge>{t.tactic}</Badge>}>
              <p>{t.description}</p>
              {ev.length ? (
                <>
                  <p>{t.interpretation}</p>
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Evidencia disponible</th>
                          <th>Evaluación</th>
                          <th>Confianza</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ev.map(e => (
                          <tr key={e.id}>
                            <td>
                              {e.id} · {e.title}
                            </td>
                            <td>{e.assessment}</td>
                            <td>{e.confidence}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <p className="muted">
                  Todavía no hay evidencia disponible para relacionar esta técnica con tu investigación.
                </p>
              )}
              <a className="external" href={t.url} target="_blank" rel="noreferrer">
                Documentación oficial <ExternalLink size={14} />
              </a>
            </Panel>
          );
        })}
      </div>
      <p className="small muted">
        Sospechosa: requiere contexto. Inferida: correlación compatible, sin prueba completa. Confirmada:
        observación verificada dentro de la simulación.
      </p>
    </>
  );
}
