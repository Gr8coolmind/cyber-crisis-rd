import type { Scenario, Session } from '../types';
import { evaluate } from '../engine/scoringEngine';
import { emails } from '../scenarios/phishing';
import type { PhishingResult } from '../engine/phishingEngine';
import { summarize } from '../engine/phishingEngine';

/** Lo que imprime una constancia, sea cual sea el escenario. Sin jsPDF: se puede usar en la vista previa. */
export interface CertificateData {
  alias: string;
  scenario: string;
  result: string;
  score: string;
  detail: string;
  issuedAt: Date;
  code: string;
}

/**
 * Código de verificación determinista (FNV-1a de 32 bits, dos pasadas).
 * La misma ruta produce siempre el mismo código: sirve para que un docente
 * reproduzca la sesión y compruebe la constancia. No es una firma criptográfica.
 */
export function certificateCode(parts: string[]): string {
  const hash = (input: string, seed: number) => {
    let h = seed >>> 0;
    for (let i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(36).toUpperCase().padStart(7, '0').slice(-4);
  };
  const joined = parts.join('|');
  return `CCRD-${hash(joined, 0x811c9dc5)}-${hash(joined, 0x2f9be6d1)}`;
}

export function ransomwareCertificate(s: Scenario, session: Session, issuedAt = new Date()): CertificateData {
  const result = evaluate(s, session);
  return {
    alias: session.alias,
    scenario: `Ransomware en Finanzas · ${s.metadata.incident}`,
    result: result.title,
    score: `${result.score.toFixed(1)} / 100`,
    detail: `Siete decisiones registradas. Propagación ${session.current.metrics.propagation}, impacto ${session.current.metrics.impact}, preservación ${session.current.metrics.evidence}.`,
    issuedAt,
    code: certificateCode([
      s.metadata.id,
      s.metadata.version,
      session.alias,
      ...session.history.map(d => d.optionId),
    ]),
  };
}

export function phishingCertificate(
  alias: string,
  answers: { id: string; verdict: string; marked: string[]; response?: string; result: PhishingResult }[],
  issuedAt = new Date(),
): CertificateData {
  const summary = summarize(answers.map(a => a.result));
  return {
    alias,
    scenario: 'Laboratorio de phishing · bandeja de Finanzas',
    result: `${summary.correct} de ${emails.length} correos clasificados correctamente`,
    score: `${summary.average} / 100`,
    detail: `Análisis de remitentes, enlaces, códigos QR, adjuntos y encabezados SPF, DKIM y DMARC. ${answers.filter(a => a.result.responseOk).length} de ${emails.length} respuestas adecuadas.`,
    issuedAt,
    code: certificateCode([
      'phishing',
      alias,
      ...answers.map(a => `${a.id}:${a.verdict}:${[...a.marked].sort().join(',')}:${a.response ?? ''}`),
    ]),
  };
}

export const issuedDate = (d: Date) =>
  d.toLocaleDateString('es-DO', { day: 'numeric', month: 'long', year: 'numeric' });
