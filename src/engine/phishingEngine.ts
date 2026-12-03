import type { Email, Verdict } from '../scenarios/phishing';

export interface PhishingAnswer {
  verdict: Verdict;
  marked: string[];
}

export interface PhishingResult {
  correct: boolean;
  found: string[];
  missed: string[];
  falseAlarms: string[];
  /** 0–100: 60 por el veredicto, 40 repartidos entre las pistas, menos 10 por falsa alarma. */
  points: number;
}

/** Corrige una respuesta. Función pura: no depende de React ni del navegador. */
export function grade(email: Email, answer: PhishingAnswer): PhishingResult {
  const clueZones = new Set(email.clues.map(c => c.zone));
  const marked = [...new Set(answer.marked)];
  const found = marked.filter(z => clueZones.has(z));
  const missed = [...clueZones].filter(z => !found.includes(z));
  const falseAlarms = marked.filter(z => !clueZones.has(z));
  const correct = answer.verdict === email.verdict;
  const clueShare = clueZones.size ? (40 * found.length) / clueZones.size : correct ? 40 : 0;
  const points = Math.max(
    0,
    Math.min(100, Math.round((correct ? 60 : 0) + clueShare - 10 * falseAlarms.length)),
  );
  return { correct, found, missed, falseAlarms, points };
}

export function summarize(results: PhishingResult[]) {
  const answered = results.length;
  const correct = results.filter(r => r.correct).length;
  const average = answered ? Math.round(results.reduce((t, r) => t + r.points, 0) / answered) : 0;
  return { answered, correct, average };
}
