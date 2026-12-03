import type { Condition, Snapshot } from '../types';
export function matches(state: Snapshot, conditions: Condition[]): boolean {
  return conditions.every(c => {
    const value =
      c.field === 'flag'
        ? (state.flags[c.key ?? ''] ?? false)
        : c.field in state.metrics
          ? state.metrics[c.field as keyof typeof state.metrics]
          : state[c.field as 'backup' | 'threat' | 'contained' | 'eradicated' | 'recovered' | 'decisions'];
    switch (c.op) {
      case 'eq':
        return value === c.value;
      case 'ne':
        return value !== c.value;
      case 'gte':
        return typeof value === 'number' && typeof c.value === 'number' && value >= c.value;
      case 'lte':
        return typeof value === 'number' && typeof c.value === 'number' && value <= c.value;
    }
  });
}
