import { describe, it, expect } from 'vitest';
import { shuffled } from '../src/utils/order';
import { scenario } from '../src/scenarios';

describe('orden de las opciones', () => {
  const ids = ['a', 'b', 'c'];

  it('es una permutación y no cambia con la misma semilla', () => {
    const one = shuffled(ids, x => x, 'semilla', 'initial');
    expect([...one].sort()).toEqual(ids);
    expect(shuffled(ids, x => x, 'semilla', 'initial')).toEqual(one);
  });

  it('la mejor opción no queda siempre en la misma posición', () => {
    const positions = new Set<number>();
    for (let i = 0; i < 40; i++)
      for (const node of scenario.situations) {
        const order = shuffled(node.options, o => o.id, `s${i}`, node.id);
        positions.add(order.findIndex(o => o.quality === 'strength'));
      }
    expect(positions.size).toBeGreaterThan(1);
  });
});
