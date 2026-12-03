import { clueKinds, type ClueKind, type Email, type Verdict } from '../scenarios/phishing';

export interface PhishingAnswer {
  verdict: Verdict;
  marked: string[];
  /** Id de la respuesta elegida en el paso «¿Qué haces ahora?». */
  response?: string;
}

export interface PhishingResult {
  correct: boolean;
  found: string[];
  missed: string[];
  falseAlarms: string[];
  responseOk: boolean;
  /** 0–100: 50 por el veredicto, 30 repartidos entre los indicadores, 20 por la respuesta, −10 por zona marcada sin indicador. */
  points: number;
}

export const WEIGHTS = { verdict: 50, clues: 30, response: 20, falseAlarm: 10 } as const;

/** Corrige una respuesta. Función pura: no depende de React ni del navegador. */
export function grade(email: Email, answer: PhishingAnswer): PhishingResult {
  const clueZones = new Set(email.clues.map(c => c.zone));
  const marked = [...new Set(answer.marked)];
  const found = marked.filter(z => clueZones.has(z));
  const missed = [...clueZones].filter(z => !found.includes(z));
  const falseAlarms = marked.filter(z => !clueZones.has(z));
  const correct = answer.verdict === email.verdict;
  const responseOk = email.responses.some(r => r.id === answer.response && r.ok);
  const clueShare = clueZones.size
    ? (WEIGHTS.clues * found.length) / clueZones.size
    : correct
      ? WEIGHTS.clues
      : 0;
  const raw =
    (correct ? WEIGHTS.verdict : 0) +
    clueShare +
    (responseOk ? WEIGHTS.response : 0) -
    WEIGHTS.falseAlarm * falseAlarms.length;
  const points = Math.max(0, Math.min(100, Math.round(raw)));
  return { correct, found, missed, falseAlarms, responseOk, points };
}

export function summarize(results: PhishingResult[]) {
  const answered = results.length;
  const correct = results.filter(r => r.correct).length;
  const average = answered ? Math.round(results.reduce((t, r) => t + r.points, 0) / answered) : 0;
  return { answered, correct, average };
}

/** Indicadores encontrados por familia, sobre los correos ya respondidos. */
export function radar(graded: { email: Email; result: PhishingResult }[]) {
  const totals = new Map<ClueKind, { found: number; total: number }>();
  for (const { email, result } of graded)
    for (const c of email.clues) {
      const t = totals.get(c.kind) ?? { found: 0, total: 0 };
      t.total++;
      if (result.found.includes(c.zone)) t.found++;
      totals.set(c.kind, t);
    }
  return (Object.keys(clueKinds) as ClueKind[])
    .filter(k => totals.has(k))
    .map(k => ({ kind: k, label: clueKinds[k], ...totals.get(k)! }));
}
