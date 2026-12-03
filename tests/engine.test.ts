import { describe, it, expect } from 'vitest';
import raw from '../src/scenarios/ransomware.json';
import { scenario as s } from '../src/scenarios';
import { validateScenario } from '../src/engine/scenarioValidator';
import { createSession, decide, optionsFor, clamp } from '../src/engine/simulationEngine';
import { score, outcome } from '../src/engine/scoringEngine';
import { restore, serialize } from '../src/utils/persistence';
import { counterfactual, referenceRun } from '../src/services/reviewService';
import type { Session } from '../src/types';
const reason = 'Justificación técnica de prueba reproducible.';
const run = (ids: string[]) => ids.reduce((x, id) => decide(s, x, id, reason), createSession(s, 'Prueba'));
export const partial = [
  'isolate',
  'scope-local',
  'logs',
  'contain-all',
  'protect',
  'eradicate-full',
  'defer',
];
export const critical = ['delay', 'local-spread', 'wipe', 'monitor', 'online', 'clean', 'unsafe'];
describe('Escenario y motor', () => {
  it('carga escenario válido con doce evidencias y nueve activos', () => {
    expect(s.evidence).toHaveLength(12);
    expect(s.infrastructure.assets).toHaveLength(9);
    expect(s.initial.metrics).toEqual({ propagation: 35, impact: 25, evidence: 80 });
  });
  it('rechaza JSON inválido', () => expect(() => validateScenario({})).toThrow());
  it('rechaza referencias inexistentes', () => {
    const x = structuredClone(raw);
    x.situations[0].options[0].next = 'inexistente';
    expect(() => validateScenario(x)).toThrow();
  });
  it('rechaza final prematuro', () => {
    const x = structuredClone(raw);
    x.situations[0].options[0].next = null;
    expect(() => validateScenario(x)).toThrow();
  });
  it('limita indicadores', () => {
    expect(clamp(-5)).toBe(0);
    expect(clamp(120)).toBe(100);
  });
  it('ramifica alcance y modifica activos sin borrar historia', () => {
    const a = run(['isolate']),
      b = run(['delay']);
    expect(a.current.situation).not.toBe(b.current.situation);
    expect(a.current.assets['PC-FIN-01']).toBe('aislado');
    expect(b.current.affected).toContain('SRV-FILES');
    expect(referenceRun(s).current.affected).toContain('PC-FIN-01');
  });
  it('no recupera memoria perdida', () => {
    const x = run(['reboot', 'scope-spread', 'capture']);
    expect(x.current.lost).toContain('EV-006');
    expect(x.current.available).not.toContain('EV-006');
    expect(x.current.available).toContain('EV-009');
  });
  it('registra snapshots sin mutar el estado original', () => {
    const x = createSession(s),
      before = serialize(x),
      y = decide(s, x, 'isolate', reason);
    expect(serialize(x)).toBe(before);
    expect(y.history[0].before.metrics.propagation).toBe(35);
    expect(y.history[0].after.metrics.propagation).toBe(10);
  });
  it('rechaza alternativas ajenas, duplicadas y solicitudes obsoletas', () => {
    const x = run(['isolate']);
    expect(() => decide(s, x, 'isolate', reason)).toThrow();
    expect(() => decide(s, x, 'scope-local', reason, 0)).toThrow();
    expect(() => decide(s, x, 'scope-local', '')).toThrow();
  });
  it('recupera persistencia mediante reproducción determinista', () => {
    const x = run(partial);
    expect(restore(s, serialize(x))).toEqual(x);
  });
  it('rechaza corrupción, versiones y snapshots alterados', () => {
    expect(() => restore(s, '{')).toThrow();
    const x = run(['isolate']);
    expect(() => restore(s, JSON.stringify({ ...x, schemaVersion: 2 }))).toThrow();
    x.current.metrics.evidence = 0;
    expect(() => restore(s, serialize(x))).toThrow();
  });
  it('calcula fórmula inicial', () => expect(score(createSession(s).current)).toBe(72.25));
  it('alcanza éxito con siete decisiones', () => {
    const x = referenceRun(s);
    expect(x.history).toHaveLength(7);
    expect(outcome(x.current)).toBe('success');
    expect(x.current.recovered).toBe(true);
  });
  it('alcanza resultado parcial con siete decisiones', () => {
    const x = run(partial);
    expect(x.history).toHaveLength(7);
    expect(outcome(x.current)).toBe('partial');
  });
  it('alcanza crisis con siete decisiones', () => {
    const x = run(critical);
    expect(x.history).toHaveLength(7);
    expect(outcome(x.current)).toBe('critical');
  });
  it('prioriza condiciones críticas sobre puntuación', () => {
    const x = referenceRun(s).current;
    x.threat = 'activa';
    x.contained = false;
    expect(outcome(x)).toBe('critical');
  });
  it('impide restaurar con amenaza activa', () => {
    const x = run(['isolate', 'scope-local', 'capture', 'contain-all', 'verify', 'clean']);
    expect(() => decide(s, x, 'restore', reason)).toThrow();
  });
  it('calcula alternativas históricas sin alterar la sesión', () => {
    const x = referenceRun(s),
      before = serialize(x),
      alt = counterfactual(s, x, 0, 'delay');
    expect(alt.current.situation).toBe('scope-spread');
    expect(serialize(x)).toBe(before);
  });
  it('recorre exhaustivamente todas las rutas: sin bloqueos, siete pasos y límites', () => {
    let paths = 0;
    const endings = new Set<string>();
    function walk(x: Session) {
      for (const n of Object.values(x.current.metrics)) expect(n).toBeGreaterThanOrEqual(0);
      for (const n of Object.values(x.current.metrics)) expect(n).toBeLessThanOrEqual(100);
      if (x.current.status === 'finalizado') {
        expect(x.history).toHaveLength(7);
        endings.add(outcome(x.current));
        paths++;
        return;
      }
      const options = optionsFor(s, x.current).filter(o => o.enabled);
      expect(options.length).toBeGreaterThan(0);
      for (const o of options) walk(decide(s, x, o.option.id, reason));
    }
    walk(createSession(s));
    expect(paths).toBeGreaterThan(500);
    expect(endings.size).toBe(3);
    console.log('Rutas completas verificadas:', paths);
  });
});
