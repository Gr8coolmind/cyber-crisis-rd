import { z } from 'zod';
import type { Scenario, Session } from '../types';
import { createSession, decide } from '../engine/simulationEngine';
const savedSchema = z.object({
  schemaVersion: z.literal(1),
  scenarioId: z.string(),
  scenarioVersion: z.string(),
  alias: z.string().max(60),
  current: z.unknown(),
  history: z
    .array(z.object({ optionId: z.string(), justification: z.string().min(8).max(1200) }).passthrough())
    .max(7),
});
export const STORAGE_KEY = 'cyber-crisis-rd:session:v1';
export function serialize(session: Session) {
  return JSON.stringify(session);
}
function canonical(value: unknown): string {
  if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
  if (value !== null && typeof value === 'object')
    return (
      '{' +
      Object.entries(value)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => JSON.stringify(k) + ':' + canonical(v))
        .join(',') +
      '}'
    );
  return JSON.stringify(value) ?? 'null';
}
export function restore(s: Scenario, raw: string): Session {
  if (raw.length > 500000) throw Error('Sesión demasiado grande.');
  const parsed = savedSchema.parse(JSON.parse(raw));
  if (parsed.scenarioId !== s.metadata.id || parsed.scenarioVersion !== s.metadata.version)
    throw Error('La versión del escenario no coincide.');
  let replay = createSession(s, parsed.alias);
  for (const h of parsed.history) replay = decide(s, replay, h.optionId, h.justification);
  if (
    canonical(replay.current) !== canonical(parsed.current) ||
    canonical(replay.history) !== canonical(parsed.history)
  )
    throw Error('La sesión guardada está alterada o corrupta.');
  return replay;
}
