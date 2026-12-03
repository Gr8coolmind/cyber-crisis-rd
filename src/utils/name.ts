/** Primer nombre para hablarle al participante; vacío si no lo dio. */
export function firstName(name: string | undefined | null): string {
  return (name ?? '').trim().split(/\s+/)[0] ?? '';
}
