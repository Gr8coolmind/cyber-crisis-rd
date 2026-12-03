import { it, expect } from 'vitest';
import { mkdirSync, writeFileSync } from 'node:fs';
import { scenario as s } from '../src/scenarios';
import { createSession, decide, optionsFor } from '../src/engine/simulationEngine';
import { outcome, score } from '../src/engine/scoringEngine';
import { createPdf } from '../src/services/pdfGenerator';
import { createCertificate, phishingCertificate, ransomwareCertificate } from '../src/services/certificate';
import { emails } from '../src/scenarios/phishing';
import { grade } from '../src/engine/phishingEngine';
it('exporta resultados reales de las rutas y PDF de referencia', () => {
  const reason = 'Ruta reproducible de verificación automatizada.';
  const paths = {
    success: s.reference,
    partial: ['isolate', 'scope-local', 'logs', 'contain-all', 'protect', 'eradicate-full', 'defer'],
    critical: ['delay', 'local-spread', 'wipe', 'monitor', 'online', 'clean', 'unsafe'],
  };
  const runs = Object.entries(paths).map(([expected, ids]) => {
    const session = ids.reduce(
      (x, id) => decide(s, x, id, reason),
      createSession(s, 'Verificación automatizada'),
    );
    expect(outcome(session.current)).toBe(expected);
    return { expected, ids, session };
  });
  let count = 0;
  const distribution = { success: 0, partial: 0, critical: 0 };
  function walk(x) {
    if (x.current.status === 'finalizado') {
      count++;
      distribution[outcome(x.current)]++;
      return;
    }
    for (const choice of optionsFor(s, x.current).filter(o => o.enabled))
      walk(decide(s, x, choice.option.id, reason));
  }
  walk(createSession(s));
  mkdirSync('docs/verification', { recursive: true });
  mkdirSync('output/pdf', { recursive: true });
  writeFileSync(
    'docs/verification/routes.json',
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        paths: count,
        distribution,
        runs: runs.map(r => ({
          expected: r.expected,
          ids: r.ids,
          score: score(r.session.current),
          metrics: r.session.current.metrics,
          decisions: r.session.history.length,
          affected: r.session.current.affected,
        })),
      },
      null,
      2,
    ),
  );
  const pdf = createPdf(s, runs[0].session);
  writeFileSync('output/pdf/Cyber-Crisis-RD-INC-2026-001.pdf', new Uint8Array(pdf.output('arraybuffer')));
  // Constancias de muestra (fecha fija para que el archivo sea reproducible).
  const at = new Date('2026-11-24T12:00:00Z');
  const sample = { ...runs[0].session, alias: 'Participante de ejemplo' };
  const save = (file, data) =>
    writeFileSync(`output/pdf/${file}`, new Uint8Array(createCertificate(data).output('arraybuffer')));
  save('Constancia-ejemplo-ransomware.pdf', ransomwareCertificate(s, sample, at));
  const answers = emails.map(e => {
    const marked = e.clues.map(c => c.zone);
    const response = e.responses.find(r => r.ok).id;
    return {
      id: e.id,
      verdict: e.verdict,
      marked,
      response,
      result: grade(e, { verdict: e.verdict, marked, response }),
    };
  });
  save('Constancia-ejemplo-phishing.pdf', phishingCertificate('Participante de ejemplo', answers, at));
  expect(count).toBeGreaterThan(500);
});
