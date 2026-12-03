import { beforeEach, afterEach, it, expect, vi } from 'vitest';
import { STORAGE_KEY } from '../src/utils/persistence';
let data: Map<string, string>;
beforeEach(() => {
  data = new Map();
  vi.resetModules();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
    removeItem: (key: string) => data.delete(key),
  });
});
afterEach(() => vi.unstubAllGlobals());
it('guarda en LocalStorage y restaura después de recargar el módulo', async () => {
  const { useSimulation } = await import('../src/store/simulationStore');
  useSimulation.getState().start('Analista');
  useSimulation.getState().act('isolate', 'Limitar la exposición conservando memoria.', 0);
  expect(data.has(STORAGE_KEY)).toBe(true);
  vi.resetModules();
  const reloaded = await import('../src/store/simulationStore');
  expect(reloaded.useSimulation.getState().session?.current.decisions).toBe(1);
  expect(reloaded.useSimulation.getState().session?.alias).toBe('Analista');
});
it('rechaza doble clic sin duplicar decisiones', async () => {
  const { useSimulation } = await import('../src/store/simulationStore');
  useSimulation.getState().start('');
  useSimulation.getState().act('isolate', 'Limitar la exposición conservando memoria.', 0);
  useSimulation.getState().act('isolate', 'Limitar la exposición conservando memoria.', 0);
  expect(useSimulation.getState().session?.history).toHaveLength(1);
  expect(useSimulation.getState().error).toBeTruthy();
});
it('maneja almacenamiento bloqueado sin perder el estado en memoria', async () => {
  vi.stubGlobal('localStorage', {
    getItem: () => null,
    setItem: () => {
      throw Error('quota');
    },
  });
  const { useSimulation } = await import('../src/store/simulationStore');
  useSimulation.getState().start('');
  expect(useSimulation.getState().session).not.toBeNull();
  expect(useSimulation.getState().saved).toBe(false);
  expect(useSimulation.getState().error).toBeTruthy();
});
it('no carga una sesión corrupta', async () => {
  data.set(STORAGE_KEY, 'malformada');
  const { useSimulation } = await import('../src/store/simulationStore');
  expect(useSimulation.getState().session).toBeNull();
  expect(useSimulation.getState().error).toBeTruthy();
});
