import { create } from 'zustand';
import type { Session } from '../types';
import { scenario } from '../scenarios';
import { createSession, decide } from '../engine/simulationEngine';
import { restore, serialize, STORAGE_KEY } from '../utils/persistence';
import { reseedOrder } from '../utils/order';
interface Store {
  session: Session | null;
  error: string | null;
  saved: boolean;
  start: (alias: string) => void;
  act: (id: string, reason: string, expected: number) => void;
  clearError: () => void;
}
function load(): Pick<Store, 'session' | 'error' | 'saved'> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return { session: raw ? restore(scenario, raw) : null, error: null, saved: !!raw };
  } catch {
    return {
      session: null,
      error:
        'No se pudo recuperar la sesión local. Puede estar corrupta, ser incompatible o estar bloqueado el almacenamiento. Inicia una nueva simulación para continuar.',
      saved: false,
    };
  }
}
function persist(session: Session) {
  try {
    localStorage.setItem(STORAGE_KEY, serialize(session));
    return { saved: true, error: null };
  } catch {
    return {
      saved: false,
      error:
        'La sesión sigue activa en memoria, pero no se pudo guardar. Exporta el informe antes de cerrar la pestaña.',
    };
  }
}
export const useSimulation = create<Store>((set, get) => ({
  ...load(),
  start: alias => {
    const session = createSession(scenario, alias);
    reseedOrder();
    set({ session, ...persist(session) });
  },
  act: (id, reason, expected) => {
    try {
      const current = get().session;
      if (!current) throw Error('Inicia una simulación.');
      const session = decide(scenario, current, id, reason, expected);
      set({ session, ...persist(session) });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'No se pudo aplicar la decisión.' });
    }
  },
  clearError: () => set({ error: null }),
}));
