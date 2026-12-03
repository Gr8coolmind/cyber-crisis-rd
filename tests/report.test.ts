import { describe, it, expect } from 'vitest';
import { scenario } from '../src/scenarios';
import { referenceRun } from '../src/services/reviewService';
import { reportModel } from '../src/services/reportModel';
import { createPdf } from '../src/services/pdfGenerator';
describe('Informe final', () => {
  it('incluye exactamente los datos de la ruta', () => {
    const session = referenceRun(scenario),
      m = reportModel(scenario, session);
    expect(m.decisions).toEqual(session.history);
    expect(m.timeline).toHaveLength(8);
    expect(m.evidence.map(e => e.id)).toEqual(
      scenario.evidence.filter(e => session.current.available.includes(e.id)).map(e => e.id),
    );
    expect(m.affected.map(a => a.id)).toEqual(session.current.affected);
    expect(m.final).toEqual(session.current.metrics);
  });
  it('genera un PDF real paginado sin modificar la sesión', () => {
    const session = referenceRun(scenario);
    session.alias = 'Participante con áéíóú';
    const before = JSON.stringify(session);
    const doc = createPdf(scenario, session, new Date('2026-11-24T12:00:00Z'));
    expect(doc.getNumberOfPages()).toBeGreaterThan(3);
    expect(doc.output().startsWith('%PDF-')).toBe(true);
    expect(JSON.stringify(session)).toBe(before);
  });
});
