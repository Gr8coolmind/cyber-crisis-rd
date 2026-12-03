import { it, expect } from 'vitest';
import { scenario } from '../src/scenarios';
import { validateScenario } from '../src/engine/scenarioValidator';
import { createSession, decide } from '../src/engine/simulationEngine';
import { outcome } from '../src/engine/scoringEngine';
import { referenceRun } from '../src/services/reviewService';
import { assistantReply } from '../src/services/assistantService';
it('interpreta una transición condicional declarada sin código arbitrario', () => {
  const s = structuredClone(scenario);
  s.situations[0].options[0].branches = [
    { when: [{ field: 'propagation', op: 'gte', value: 10 }], next: 'scope-spread' },
  ];
  validateScenario(s);
  const result = decide(s, createSession(s), 'isolate', 'Prueba de bifurcación declarativa.');
  expect(result.current.situation).toBe('scope-spread');
});
it('rechaza condiciones con flags inexistentes y comparaciones incompatibles', () => {
  const s = structuredClone(scenario);
  s.situations[0].options[0].requires = [{ field: 'flag', key: 'inexistente', op: 'eq', value: true }];
  expect(() => validateScenario(s)).toThrow();
  s.situations[0].options[0].requires = [{ field: 'backup', op: 'gte', value: 20 }];
  expect(() => validateScenario(s)).toThrow();
});
it('aplica umbrales críticos e impide éxito sin recuperación', () => {
  const s = referenceRun(scenario).current;
  expect(outcome({ ...s, metrics: { propagation: 65, impact: 0, evidence: 100 } })).toBe('critical');
  expect(outcome({ ...s, metrics: { propagation: 0, impact: 75, evidence: 100 } })).toBe('critical');
  expect(outcome({ ...s, recovered: false })).toBe('partial');
  expect(outcome({ ...s, metrics: { propagation: 25, impact: 30, evidence: 70 } })).toBe('partial');
});
it('el asistente solo interpreta evidencias disponibles', () => {
  const state = createSession(scenario).current;
  expect(assistantReply(scenario, state, 'EV-006')).toContain('no está disponible');
  expect(assistantReply(scenario, state, 'EV-005')).toContain('confianza');
  expect(assistantReply(scenario, state, 'EDR')).toContain('endpoints');
});
