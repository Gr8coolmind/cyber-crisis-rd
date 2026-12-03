import { useEffect, useRef, useState } from 'react';

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Cuenta desde el valor anterior hasta el nuevo con una curva suave.
 * Con movimiento reducido devuelve el valor final sin animar.
 */
export function useCountUp(
  target: number,
  { duration = 700, from }: { duration?: number; from?: number } = {},
) {
  const [value, setValue] = useState(from ?? target);
  const last = useRef(from ?? target);
  useEffect(() => {
    const start = last.current;
    if (start === target || reduced()) {
      last.current = target;
      setValue(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = start + (target - start) * eased;
      last.current = v;
      setValue(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}
