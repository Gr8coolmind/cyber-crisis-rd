import { describe, it, expect } from 'vitest';
import { scenario } from '../src/scenarios';
import { referenceRun } from '../src/services/reviewService';
import {
  certificateCode,
  createCertificate,
  phishingCertificate,
  ransomwareCertificate,
} from '../src/services/certificate';
import { emails } from '../src/scenarios/phishing';
import { grade } from '../src/engine/phishingEngine';

const at = new Date('2026-11-24T12:00:00Z');

describe('Constancia de finalización', () => {
  it('el código es determinista y cambia con la ruta', () => {
    const a = certificateCode(['ransomware', 'Analista', 'isolate']);
    expect(a).toMatch(/^CCRD-[0-9A-Z]{4}-[0-9A-Z]{4}$/);
    expect(certificateCode(['ransomware', 'Analista', 'isolate'])).toBe(a);
    expect(certificateCode(['ransomware', 'Analista', 'delay'])).not.toBe(a);
  });

  it('resume la ruta de referencia del ransomware', () => {
    const session = referenceRun(scenario);
    session.alias = 'Analista 02';
    const data = ransomwareCertificate(scenario, session, at);
    expect(data.alias).toBe('Analista 02');
    expect(data.score).toBe('89.5 / 100');
    expect(ransomwareCertificate(scenario, session, at).code).toBe(data.code);
  });

  it('resume el laboratorio de phishing', () => {
    const answers = emails.map(e => {
      const marked = e.clues.map(c => c.zone);
      const response = e.responses.find(r => r.ok)!.id;
      return {
        id: e.id,
        verdict: e.verdict,
        marked,
        response,
        result: grade(e, { verdict: e.verdict, marked, response }),
      };
    });
    const data = phishingCertificate('', answers, at);
    expect(data.result).toBe(`${emails.length} de ${emails.length} correos clasificados correctamente`);
    expect(data.score).toBe('100 / 100');
  });

  it('genera un PDF real de una página, con acentos y sin alias', () => {
    const doc = createCertificate({
      alias: '',
      scenario: 'Prueba con áéíóú ñ',
      result: 'Éxito',
      score: '100 / 100',
      detail: 'Detalle',
      issuedAt: at,
      code: 'CCRD-TEST-0000',
    });
    expect(doc.getNumberOfPages()).toBe(1);
    expect(doc.output().startsWith('%PDF-')).toBe(true);
  });
});
