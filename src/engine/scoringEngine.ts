import type { Scenario, Session, Snapshot } from '../types';
export function score(s: Snapshot) {
  return (
    Math.round(
      (0.4 * (100 - s.metrics.propagation) + 0.35 * (100 - s.metrics.impact) + 0.25 * s.metrics.evidence) *
        100,
    ) / 100
  );
}
export function outcome(s: Snapshot): 'success' | 'partial' | 'critical' {
  const p = score(s),
    m = s.metrics;
  if (
    p < 50 ||
    m.propagation >= 65 ||
    m.impact >= 75 ||
    (s.threat === 'activa' && (!s.contained || s.flags.reinfection))
  )
    return 'critical';
  if (p >= 80 && m.propagation <= 25 && m.impact <= 30 && m.evidence >= 70 && s.eradicated && s.recovered)
    return 'success';
  return 'partial';
}
export function evaluate(s: Scenario, session: Session) {
  const key = outcome(session.current);
  return {
    score: score(session.current),
    key,
    title: s.outcomes[key],
    strengths: session.history.filter(h => h.quality === 'strength').map(h => h.rationale),
    errors: session.history.filter(h => h.quality === 'risk').map(h => h.rationale),
    tradeoffs: session.history.filter(h => h.quality === 'tradeoff').map(h => h.rationale),
    recommendations: [
      ...new Set(
        session.history
          .filter(h => h.quality !== 'strength')
          .map(h => h.recommendation)
          .concat(s.recommendations),
      ),
    ],
  };
}
