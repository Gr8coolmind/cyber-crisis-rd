import type { Scenario, Session } from '../types';
import { decide, createSession, optionsFor } from '../engine/simulationEngine';
export function counterfactual(s: Scenario, session: Session, index: number, optionId: string) {
  const h = session.history[index];
  if (!h) throw Error('Decisión histórica inexistente.');
  return decide(
    s,
    {
      ...session,
      current: structuredClone(h.before),
      history: structuredClone(session.history.slice(0, index)),
    },
    optionId,
    'Comparación educativa desde una copia del estado histórico.',
  );
}
export function referenceRun(s: Scenario) {
  return s.reference.reduce(
    (state, id) => decide(s, state, id, 'Estrategia educativa de referencia documentada.'),
    createSession(s, 'Referencia'),
  );
}
export function contextualReference(s: Scenario, session: Session, index: number) {
  const h = session.history[index];
  return optionsFor(s, h.before).find(x => x.enabled && s.reference.includes(x.option.id))?.option ?? null;
}
