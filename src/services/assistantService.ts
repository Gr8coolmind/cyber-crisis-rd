import type { Scenario, Snapshot } from '../types';
import { matches } from '../engine/conditionEngine';
const glossary: Record<string, string> = {
  ransomware:
    'Ransomware: software malicioso que puede bloquear o cifrar datos para exigir un pago. En este laboratorio solo cambian datos simulados.',
  edr: 'EDR: detección y respuesta en endpoints. Correlaciona actividad del equipo y permite acciones como aislamiento. Una alerta requiere investigación.',
  siem: 'SIEM: centraliza y correlaciona registros de distintas fuentes. Su valor depende de cobertura, calidad y contexto.',
  ioc: 'IOC: indicador de compromiso, como un hash, dominio o patrón. No atribuye por sí solo un incidente a un actor.',
  respuesta:
    'La respuesta coordina investigación, contención, erradicación y recuperación, con comunicación y aprendizaje continuo. Las fases pueden solaparse.',
};
export function assistantReply(s: Scenario, state: Snapshot, message: string): string {
  const q = message.trim().toLocaleLowerCase('es');
  const evidence = s.evidence.find(e => q.includes(e.id.toLowerCase()));
  if (evidence)
    return state.available.includes(evidence.id)
      ? `${evidence.id}: ${evidence.interpretation} Evaluación ${evidence.assessment}; confianza educativa ${evidence.confidence}%.`
      : 'Esa evidencia no está disponible en tu ruta actual. Revisa el visor y las fuentes que todavía puedes preservar.';
  const concept = Object.keys(glossary).find(k => q.includes(k));
  if (concept) return glossary[concept];
  const hints = s.hints.filter(h => matches(state, h.when));
  return hints.length
    ? hints.map(h => h.text).join('\n\n')
    : 'Documenta qué observaciones sustentan tus conclusiones y qué validaciones necesitaría el negocio para aceptar la recuperación. Puedes preguntar por EDR, SIEM, IOC, ransomware o una evidencia disponible.';
}
