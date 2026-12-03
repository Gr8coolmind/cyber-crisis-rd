import { useState } from 'react';
import { Link } from 'react-router-dom';
import { scenario } from '../scenarios';
import { useSimulation } from '../store/simulationStore';
import { counterfactual, contextualReference, referenceRun } from '../services/reviewService';
import { optionsFor } from '../engine/simulationEngine';
import { score } from '../engine/scoringEngine';
import { EmptySession, PageHeading, Panel, Badge } from '../components/ui/Primitives';
import { Timeline } from '../components/soc/Timeline';
export default function Review() {
  const session = useSimulation(s => s.session);
  const [index, setIndex] = useState(0);
  const [alternative, setAlternative] = useState('');
  if (!session) return <EmptySession />;
  if (session.current.status !== 'finalizado')
    return (
      <Panel title="La revisión comienza al finalizar">
        <p>
          Completa las siete decisiones para comparar alternativas sin adelantar la estrategia de referencia.
        </p>
        <Link to="/simulacion" className="button primary">
          Continuar simulación
        </Link>
      </Panel>
    );
  const h = session.history[index];
  const opts = optionsFor(scenario, h.before).filter(x => x.enabled);
  const ref = contextualReference(scenario, session, index);
  const selected = opts.find(x => x.option.id === alternative)?.option.id ?? h.optionId;
  const alt = counterfactual(scenario, session, index, selected);
  const reference = referenceRun(scenario);
  return (
    <>
      <PageHeading
        eyebrow="AFTER-ACTION REVIEW / APRENDER DE LA RESPUESTA"
        title="Reconstruye el momento de decisión"
        description="Las alternativas usan una copia del estado histórico y el mismo motor. Tu sesión original permanece intacta."
      />
      <div className="review-steps">
        {session.history.map((d, i) => (
          <button
            key={d.optionId}
            aria-pressed={index === i}
            className={index === i ? 'active' : ''}
            onClick={() => {
              setIndex(i);
              setAlternative('');
            }}
          >
            {i + 1}
            <span>{d.title}</span>
          </button>
        ))}
      </div>
      <Panel
        title={`${index + 1}. ${h.title}`}
        tag={
          <Badge tone={h.quality === 'risk' ? 'red' : 'cyan'}>
            {h.quality === 'risk' ? 'Momento de riesgo' : 'Decisión registrada'}
          </Badge>
        }
      >
        <p>
          <strong>Justificación:</strong> {h.justification}
        </p>
        <p>{h.rationale}</p>
        <p className="small muted">
          Evidencias al decidir: {h.before.available.join(', ')}. Perdidas:{' '}
          {h.before.lost.join(', ') || 'ninguna'}.
        </p>
        <label className="field">
          Explorar una alternativa disponible en ese momento
          <select value={selected} onChange={e => setAlternative(e.target.value)}>
            {opts.map(x => (
              <option key={x.option.id} value={x.option.id}>
                {x.option.title}
              </option>
            ))}
          </select>
        </label>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Variable</th>
                <th>Antes</th>
                <th>Decisión real</th>
                <th>Alternativa</th>
              </tr>
            </thead>
            <tbody>
              {(['propagation', 'impact', 'evidence'] as const).map((k, i) => (
                <tr key={k}>
                  <td>{['Propagación', 'Impacto', 'Preservación'][i]}</td>
                  <td>{h.before.metrics[k]}</td>
                  <td>{h.after.metrics[k]}</td>
                  <td>{alt.current.metrics[k]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{alt.history.at(-1)?.event}</p>
        <div className="two-grid">
          <div>
            <h3>Consecuencias adicionales</h3>
            <p>Evidencias: {alt.current.available.join(', ')}</p>
            <p>Afectados históricos: {alt.current.affected.join(', ')}</p>
            <p>
              Respaldo: {alt.current.backup} · amenaza: {alt.current.threat}
            </p>
            <p>Siguiente situación: {alt.current.situation ?? 'Finalizado'}</p>
          </div>
          <div>
            <h3>Referencia contextual</h3>
            <p>
              {ref
                ? `La estrategia de referencia permite: ${ref.title}. ${ref.rationale}`
                : 'La intervención de referencia no está habilitada desde este estado. Las decisiones previas modificaron sus prerrequisitos.'}
            </p>
            <p className="muted">
              Esta comparación evalúa una intervención, no predice automáticamente el resto del recorrido.
            </p>
          </div>
        </div>
        <details>
          <summary>Inspeccionar estados completos anterior y posterior</summary>
          <pre>
            {JSON.stringify({ anterior: h.before, posterior: h.after, alternativa: alt.current }, null, 2)}
          </pre>
        </details>
      </Panel>
      <Panel title="Estrategia de referencia desde el inicio">
        <p>
          Tu resultado: {score(session.current)} / 100. Referencia: {score(reference.current)} / 100.
        </p>
        <ol>
          {reference.history.map(d => (
            <li key={d.optionId}>{d.title}</li>
          ))}
        </ol>
        <p className="muted">
          Es una ruta educativa de comparación, no una receta universal. Desde un estado histórico distinto,
          algunas intervenciones pueden no estar disponibles.
        </p>
      </Panel>
      <Timeline session={session} />
    </>
  );
}
