import type { Scenario, Session } from '../types';
import { evaluate } from '../engine/scoringEngine';
import { timeline } from '../engine/eventEngine';
export function reportModel(s: Scenario, session: Session) {
  return {
    metadata: s.metadata,
    alias: session.alias,
    status: session.current.status,
    initial: s.initial.metrics,
    final: session.current.metrics,
    evaluation: evaluate(s, session),
    timeline: timeline(session),
    decisions: session.history,
    evidence: s.evidence.filter(e => session.current.available.includes(e.id)),
    lost: session.current.lost,
    affected: session.current.affected.map(id => ({ id, status: session.current.assets[id] })),
    backup: session.current.backup,
    threat: session.current.threat,
    recovered: session.current.recovered,
    references: s.references,
  };
}
