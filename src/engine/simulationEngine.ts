import type { Scenario, Session, Snapshot } from '../types';
import { matches } from './conditionEngine';
export const clamp = (n: number) => Math.max(0, Math.min(100, n));
export function createSession(s: Scenario, alias = ''): Session {
  return {
    schemaVersion: 1,
    scenarioId: s.metadata.id,
    scenarioVersion: s.metadata.version,
    alias: alias.trim().slice(0, 60),
    history: [],
    current: {
      metrics: { ...s.initial.metrics },
      situation: s.initial.situation,
      decisions: 0,
      status: 'en curso',
      assets: Object.fromEntries(s.infrastructure.assets.map(a => [a.id, a.status])),
      affected: [...s.initial.affected],
      available: [...s.initial.evidence],
      lost: [],
      flags: {},
      backup: 'desconocido',
      threat: 'activa',
      contained: false,
      eradicated: false,
      recovered: false,
      minutes: s.initial.minutes,
    },
  };
}
export function optionsFor(s: Scenario, state: Snapshot) {
  return (
    s.situations
      .find(n => n.id === state.situation)
      ?.options.map(option => ({ option, enabled: matches(state, option.requires) })) ?? []
  );
}
export function decide(
  s: Scenario,
  session: Session,
  optionId: string,
  justification: string,
  expectedDecision = session.current.decisions,
): Session {
  const before = session.current;
  if (before.status === 'finalizado' || before.decisions !== expectedDecision)
    throw Error('La decisión ya se aplicó o la sesión terminó.');
  const option = optionsFor(s, before).find(x => x.option.id === optionId);
  if (!option?.enabled) throw Error('Alternativa no disponible en esta situación.');
  if (justification.trim().length < 8 || justification.length > 1200)
    throw Error('Escribe una justificación técnica de 8 a 1200 caracteres.');
  const o = option.option,
    e = o.effects,
    after: Snapshot = structuredClone(before);
  for (const k of ['propagation', 'impact', 'evidence'] as const)
    after.metrics[k] = clamp(before.metrics[k] + e.delta[k]);
  after.affected = [...new Set([...before.affected, ...e.affected])];
  if (e.affectedStatus)
    after.affected.forEach(id => {
      after.assets[id] = e.affectedStatus!;
    });
  e.assets.forEach(a => {
    after.assets[a.id] = a.status;
    if (a.status === 'comprometido' && !after.affected.includes(a.id)) after.affected.push(a.id);
  });
  after.lost = [...new Set([...before.lost, ...e.lose])];
  after.available = [...new Set([...before.available, ...e.unlock])].filter(id => !after.lost.includes(id));
  after.flags = { ...before.flags, ...e.flags };
  if (e.backup) after.backup = e.backup;
  if (e.threat) after.threat = e.threat;
  for (const k of ['contained', 'eradicated', 'recovered'] as const) if (e[k] !== undefined) after[k] = e[k];
  if (after.eradicated !== (after.threat === 'erradicada')) throw Error('Estado de amenaza inconsistente.');
  if (after.recovered && (!after.eradicated || after.backup !== 'verificado'))
    throw Error('Recuperación sin erradicación y respaldo verificado.');
  after.decisions++;
  after.minutes += o.minutes;
  after.situation = o.branches.find(b => matches(after, b.when))?.next ?? o.next;
  after.status = after.situation === null ? 'finalizado' : 'en curso';
  if ((after.status === 'finalizado') !== (after.decisions === 7))
    throw Error('Recorrido inválido: deben existir siete decisiones.');
  return {
    ...session,
    current: after,
    history: [
      ...session.history,
      {
        optionId,
        title: o.title,
        justification: justification.trim(),
        before: structuredClone(before),
        after: structuredClone(after),
        event: o.event,
        rationale: o.rationale,
        recommendation: o.recommendation,
        quality: o.quality,
        alternatives: optionsFor(s, before)
          .filter(x => x.enabled)
          .map(x => x.option.id),
      },
    ],
  };
}
