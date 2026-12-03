import { jsPDF } from 'jspdf';
import type { Scenario, Session } from '../types';
import { evaluate } from '../engine/scoringEngine';
import { emails } from '../scenarios/phishing';
import type { PhishingResult } from '../engine/phishingEngine';
import { summarize } from '../engine/phishingEngine';

/** Lo que imprime una constancia, sea cual sea el escenario. */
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
  answers: { id: string; verdict: string; marked: string[]; result: PhishingResult }[],
  issuedAt = new Date(),
): CertificateData {
  const summary = summarize(answers.map(a => a.result));
  return {
    alias,
    scenario: 'Laboratorio de phishing · bandeja de Finanzas',
    result: `${summary.correct} de ${emails.length} correos clasificados correctamente`,
    score: `${summary.average} / 100`,
    detail: 'Análisis de remitentes, enlaces, adjuntos y encabezados SPF, DKIM y DMARC.',
    issuedAt,
    code: certificateCode([
      'phishing',
      alias,
      ...answers.map(a => `${a.id}:${a.verdict}:${[...a.marked].sort().join(',')}`),
    ]),
  };
}

/** Constancia apaisada A4 en la paleta de la aplicación: grafito y naranja de seguridad. */
export function createCertificate(data: CertificateData) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const W = 297,
    H = 210,
    left = 24;
  doc.setProperties({
    title: 'Constancia de finalización - Cyber Crisis RD',
    subject: data.scenario,
    author: 'Grupo 2 - PUCMM',
    creator: 'Cyber Crisis RD 1.1.0',
  });
  const clean = (t: string) => t.replace(/[–—]/g, '-').replace(/→/g, '->');

  doc.setFillColor(24, 25, 27);
  doc.rect(0, 0, W, H, 'F');
  doc.setFillColor(255, 74, 31);
  doc.rect(0, 0, 8, H, 'F');

  doc.setTextColor(156, 158, 163);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('Cyber Crisis RD  ·  PUCMM  ·  Ciberinteligencia  ·  Grupo 2', left, 26);

  doc.setTextColor(239, 240, 241);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(40);
  doc.text('Constancia de finalización', left, 54);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  doc.setTextColor(200, 202, 205);
  doc.text('Se deja constancia de que', left, 74);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(30);
  doc.setTextColor(255, 74, 31);
  doc.text(clean(data.alias.trim() || 'Participante anónimo'), left, 90, { maxWidth: W - left * 2 });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  doc.setTextColor(200, 202, 205);
  doc.text('completó el escenario', left, 104);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(239, 240, 241);
  doc.setFontSize(18);
  doc.text(clean(data.scenario), left, 114, { maxWidth: W - left * 2 });

  const boxY = 130;
  const cols: [string, string][] = [
    ['Resultado', data.result],
    ['Puntuación', data.score],
    ['Fecha', data.issuedAt.toLocaleDateString('es-DO', { day: 'numeric', month: 'long', year: 'numeric' })],
  ];
  const colW = (W - left * 2) / 3;
  cols.forEach(([label, value], i) => {
    const x = left + i * colW;
    doc.setFillColor(34, 36, 39);
    doc.rect(x, boxY, colW - 4, 30, 'F');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(156, 158, 163);
    doc.text(label, x + 6, boxY + 9);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(239, 240, 241);
    doc.text(doc.splitTextToSize(clean(value), colW - 16) as string[], x + 6, boxY + 18);
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(200, 202, 205);
  doc.text(clean(data.detail), left, 172, { maxWidth: W - left * 2 - 70 });

  doc.setFont('courier', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(255, 74, 31);
  doc.text(data.code, W - left, 172, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(156, 158, 163);
  doc.text('Código de verificación', W - left, 178, { align: 'right' });

  doc.setFontSize(9);
  doc.text(
    'Constancia educativa de participación en un entorno 100 % simulado. No es una certificación ni acredita competencias profesionales.',
    left,
    196,
  );
  return doc;
}

export function downloadCertificate(data: CertificateData, file: string) {
  createCertificate(data).save(file);
}
