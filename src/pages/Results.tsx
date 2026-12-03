import { useMemo, useState } from 'react';
import { Download, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { scenario } from '../scenarios';
import { useSimulation } from '../store/simulationStore';
import { evaluate } from '../engine/scoringEngine';
import { EmptySession, PageHeading, Panel, Badge } from '../components/ui/Primitives';
import { EvolutionChart } from '../components/soc/EvolutionChart';
import { CertificateCard } from '../components/certificate/CertificateCard';
import { ransomwareCertificate } from '../services/certificateData';
import { useCountUp } from '../hooks/useCountUp';
import { firstName } from '../utils/name';
export default function Results() {
  const session = useSimulation(s => s.session);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const result = useMemo(() => (session ? evaluate(scenario, session) : null), [session]);
  const certificate = useMemo(
    () => (session?.current.status === 'finalizado' ? ransomwareCertificate(scenario, session) : null),
    [session],
  );
  const score = useCountUp(result?.score ?? 0, { from: 0, duration: 1100 });
  if (!session || !result) return <EmptySession />;
  const done = session.current.status === 'finalizado',
    name = firstName(session.alias);
  async function download() {
    if (!session) return;
    setBusy(true);
    setError('');
    try {
      const { downloadPdf } = await import('../services/pdfGenerator');
      downloadPdf(scenario, session);
    } catch {
      setError('No se pudo generar el PDF. Vuelve a intentarlo.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <PageHeading
        title={
          done
            ? name
              ? `${name}, este es tu desenlace`
              : 'El resultado de tus decisiones'
            : 'Informe provisional'
        }
        description={
          done
            ? 'Evaluación derivada de la ruta registrada.'
            : 'Completa siete decisiones para obtener el desenlace definitivo.'
        }
        action={
          <div className="actions">
            <button onClick={download} disabled={busy}>
              <Download size={17} />
              {busy ? 'Generando…' : 'Informe PDF'}
            </button>
          </div>
        }
      />
      {error && (
        <p role="alert" className="notice">
          {error}
        </p>
      )}
      <Panel className="result-hero">
        <div className="score">
          {score.toFixed(1)}
          <span>/100</span>
        </div>
        <div>
          <Badge tone={result.key === 'success' ? 'green' : result.key === 'critical' ? 'red' : 'amber'}>
            {done ? 'Resultado final' : 'Provisional'}
          </Badge>
          <h2>{result.title}</h2>
          <p>
            Amenaza {session.current.threat} · Respaldo {session.current.backup} · Recuperación{' '}
            {session.current.recovered ? 'validada' : 'pendiente'}
          </p>
          {done && (
            <Link to="/revision" className="external">
              Explorar After-Action Review <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </Panel>
      {certificate && <CertificateCard data={certificate} file="Constancia-Cyber-Crisis-RD.pdf" />}
      <div className="two-grid">
        <Panel title="Comparación de estados">
          <table>
            <thead>
              <tr>
                <th>Indicador</th>
                <th>Inicial</th>
                <th>Actual</th>
              </tr>
            </thead>
            <tbody>
              {(
                [
                  ['propagation', 'Propagación'],
                  ['impact', 'Impacto operativo'],
                  ['evidence', 'Preservación'],
                ] as const
              ).map(([key, label]) => (
                <tr key={key}>
                  <td>{label}</td>
                  <td>{scenario.initial.metrics[key]}</td>
                  <td>{session.current.metrics[key]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="small muted">
            Ponderaciones educativas: 40% propagación, 35% impacto, 25% preservación. No son métricas
            oficiales de NIST.
          </p>
        </Panel>
        <Panel title="Balance técnico">
          <h3>Fortalezas</h3>
          {result.strengths.length ? (
            <ul>
              {result.strengths.map(t => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          ) : (
            <p className="muted">Sin fortalezas registradas todavía.</p>
          )}
          <h3>Errores y riesgos</h3>
          {result.errors.length ? (
            <ul>
              {result.errors.map(t => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          ) : (
            <p className="muted">Sin decisiones clasificadas como riesgo.</p>
          )}
        </Panel>
      </div>
      <EvolutionChart session={session} />
      <div className="two-grid">
        <Panel title="Compromisos y limitaciones">
          <ul>
            {result.tradeoffs.map(t => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {!result.tradeoffs.length && <p>No se registraron decisiones de compromiso.</p>}
          <p>Activos afectados históricamente: {session.current.affected.join(', ')}.</p>
        </Panel>
        <Panel title="Recomendaciones y lecciones">
          <ul>
            {result.recommendations.map(t => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Panel>
      </div>
      <Panel title="Decisiones relevantes">
        {session.history.map((h, i) => (
          <details key={h.optionId}>
            <summary>
              {i + 1}. {h.title}
            </summary>
            <p>
              <strong>Tu justificación:</strong> {h.justification}
            </p>
            <p>{h.rationale}</p>
            <p className="small muted">
              Propagación {h.before.metrics.propagation} → {h.after.metrics.propagation}; impacto{' '}
              {h.before.metrics.impact} → {h.after.metrics.impact}; preservación {h.before.metrics.evidence} →{' '}
              {h.after.metrics.evidence}.
            </p>
          </details>
        ))}
      </Panel>
    </>
  );
}
