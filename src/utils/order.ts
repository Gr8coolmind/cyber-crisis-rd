/**
 * Orden aleatorio de las opciones, estable durante una partida.
 * Cada partida nueva genera una semilla; con la misma semilla el orden no cambia al recargar,
 * así las opciones no saltan de sitio mientras el participante lee. Solo afecta a la presentación:
 * el motor, la puntuación y las pruebas no dependen del orden.
 */
const KEY = 'ccrd-order-seed';

const newSeed = () => Math.random().toString(36).slice(2, 10);

export function orderSeed(): string {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return saved;
    const seed = newSeed();
    localStorage.setItem(KEY, seed);
    return seed;
  } catch {
    return 'ccrd';
  }
}

/** Nueva semilla: se llama al iniciar una simulación o repetir el laboratorio. */
export function reseedOrder(): string {
  const seed = newSeed();
  try {
    localStorage.setItem(KEY, seed);
  } catch {
    /* Sin almacenamiento: el orden seguirá siendo variado dentro de esta pestaña. */
  }
  return seed;
}

const hash = (t: string) =>
  [...t].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);

/** Devuelve una copia ordenada por la semilla; `salt` distingue cada pregunta. */
export function shuffled<T>(items: readonly T[], key: (item: T) => string, seed: string, salt: string): T[] {
  return [...items].sort((a, b) => hash(`${seed}|${salt}|${key(a)}`) - hash(`${seed}|${salt}|${key(b)}`));
}
