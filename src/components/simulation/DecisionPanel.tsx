import { useState } from 'react';
import { ArrowRight, LockKeyhole, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { scenario } from '../../scenarios';
import { useSimulation } from '../../store/simulationStore';
import { optionsFor } from '../../engine/simulationEngine';
import { Panel, Badge } from '../ui/Primitives';
import { firstName } from '../../utils/name';
import { orderSeed, shuffled } from '../../utils/order';
export function DecisionPanel() {
  const { session, act } = useSimulation();
  const [selected, setSelected] = useState('');
  const [reason, setReason] = useState('');
  const [confirm, setConfirm] = useState(false);
  if (!session) return null;
  const name = firstName(session.alias);
  const state = session.current,
    node = scenario.situations.find(n => n.id === state.situation);
  if (!node)
    return (
      <Panel title="Ejercicio finalizado" className="decision-panel is-done">
        <p>
          {name ? `${name}, las` : 'Las'} siete decisiones quedaron registradas. Revisa el desenlace, descarga
          tu constancia y contrasta tus decisiones con las alternativas.
        </p>
        <Link to="/informe" className="button primary">
          Ver desenlace y constancia <ArrowRight size={16} />
        </Link>
      </Panel>
    );
  const choices = shuffled(optionsFor(scenario, state), c => c.option.id, orderSeed(), node.id);
  const chosen = choices.find(c => c.option.id === selected && c.enabled);
  const latest = session.history.at(-1);
  return (
    <Panel
      className="decision-panel"
      title="Situación actual"
      tag={<Badge tone="accent">Decisión {node.stage} / 7</Badge>}
    >
      <h3>{node.title}</h3>
      <p>{node.narrative}</p>
      {latest && (
        <details className="feedback">
          <summary>
            <CheckCircle2 size={15} /> Última consecuencia registrada
          </summary>
          <p>{latest.event}</p>
          <p className="mono small">
            P {latest.before.metrics.propagation} → {latest.after.metrics.propagation} · I{' '}
            {latest.before.metrics.impact} → {latest.after.metrics.impact} · E{' '}
            {latest.before.metrics.evidence} → {latest.after.metrics.evidence}
          </p>
        </details>
      )}
      <fieldset disabled={confirm}>
        <legend>{name ? `¿Qué haces, ${name}?` : 'Selecciona una intervención'}</legend>
        <div className="choices">
          {choices.map(({ option: o, enabled }) => (
            <label
              className={`choice ${selected === o.id ? 'selected' : ''} ${!enabled ? 'disabled' : ''}`}
              key={o.id}
            >
              <input
                type="radio"
                name="decision"
                value={o.id}
                checked={selected === o.id}
                disabled={!enabled}
                onChange={() => setSelected(o.id)}
              />
              <div>
                <strong>
                  {!enabled && <LockKeyhole size={14} />} {o.title}
                </strong>
                <p>{o.description}</p>
                {!enabled && <small>{o.blockedReason}</small>}
              </div>
            </label>
          ))}
        </div>
        <label className="field">
          Justificación técnica
          <textarea
            rows={3}
            maxLength={1200}
            value={reason}
            onChange={e => setReason(e.target.value)}
            placeholder="Describe la evidencia y el riesgo que sustentan tu decisión…"
          />
        </label>
      </fieldset>
      {confirm ? (
        <div className="confirmation" role="group" aria-label="Confirmar intervención">
          <p>¿Registrar «{chosen?.option.title}»? Sus consecuencias quedarán en el historial.</p>
          <button
            className="primary"
            onClick={() => {
              if (chosen) act(chosen.option.id, reason, state.decisions);
              setSelected('');
              setReason('');
              setConfirm(false);
            }}
          >
            Confirmar intervención
          </button>
          <button onClick={() => setConfirm(false)}>Volver</button>
        </div>
      ) : (
        <button
          className="primary"
          disabled={!chosen || reason.trim().length < 8}
          onClick={() => setConfirm(true)}
        >
          Registrar decisión <ArrowRight size={16} />
        </button>
      )}
      <p className="small muted">
        Las acciones solo modifican este laboratorio. El tiempo avanza con tus decisiones.
      </p>
    </Panel>
  );
}
