import { it, expect } from 'vitest';
import { mkdirSync, writeFileSync } from 'node:fs';
import { scenario as s } from '../src/scenarios';
import { createSession, decide, optionsFor } from '../src/engine/simulationEngine';
import { outcome, score } from '../src/engine/scoringEngine';
import { createPdf } from '../src/services/pdfGenerator';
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
  expect(count).toBeGreaterThan(500);
});
