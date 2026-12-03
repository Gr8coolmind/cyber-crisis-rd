import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Scenario, Session } from '../types';
import { reportModel } from './reportModel';
import { narrativeTime } from '../engine/eventEngine';
export function createPdf(s: Scenario, session: Session, generatedAt = new Date()) {
  const model = reportModel(s, session),
    doc = new jsPDF();
  let y = 28;
  doc.setProperties({
    title: 'Cyber Crisis RD - ' + s.metadata.incident,
    subject: 'Informe educativo de respuesta a incidentes',
    author: 'Grupo 2 - PUCMM',
    creator: 'Cyber Crisis RD 1.2.0',
  });
  const clean = (t: string) =>
    t
      .replace(/[\u0000-\u001f]/g, ' ')
      .replace(/→/g, '->')
      .replace(/[–—]/g, '-');
  const ensureRoom = (height: number) => {
    if (y + height > 268) {
      doc.addPage();
      y = 28;
    }
  };
  const text = (t: string, size = 10) => {
    doc.setFontSize(size);
    const lines = doc.splitTextToSize(clean(t), 174) as string[];
    if (lines.length * size * 0.48 < 220) ensureRoom(lines.length * size * 0.48);
    for (const line of lines) {
      if (y > 268) {
        doc.addPage();
        y = 28;
      }
      doc.text(line, 18, y);
      y += size * 0.48;
    }
    y += 4;
  };
  const heading = (t: string) => {
    if (y > 245) {
      doc.addPage();
      y = 28;
    }
    doc.setTextColor(24, 25, 27);
    doc.setFont('helvetica', 'bold');
    text(t, 15);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(35, 45, 60);
  };
  const table = (head: string[], body: string[][]) => {
    autoTable(doc, {
      startY: y,
      head: [head],
      body: body.map(row => row.map(clean)),
      margin: { top: 26, bottom: 22, left: 18, right: 18 },
      styles: { fontSize: 8, cellPadding: 3, overflow: 'linebreak' },
      headStyles: { fillColor: [34, 36, 39], textColor: [239, 240, 241] },
      alternateRowStyles: { fillColor: [244, 244, 245] },
      rowPageBreak: 'avoid',
      didDrawPage: () => {},
    });
    y =
      (
        doc as jsPDF & {
          lastAutoTable: {
            finalY: number;
          };
        }
      ).lastAutoTable.finalY + 10;
  };
  // Portada en la paleta de la aplicación: grafito con la barra naranja de seguridad.
  doc.setFillColor(24, 25, 27);
  doc.rect(0, 0, 210, 297, 'F');
  doc.setFillColor(255, 74, 31);
  doc.rect(0, 0, 6, 297, 'F');
  doc.setTextColor(156, 158, 163);
  y = 50;
  text('PUCMM · Ciberinteligencia · Grupo 2', 11);
  y = 82;
  doc.setTextColor(239, 240, 241);
  doc.setFont('helvetica', 'bold');
  text('Cyber Crisis RD', 28);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(255, 74, 31);
  text('Informe de respuesta a incidentes', 17);
  y = 123;
  doc.setTextColor(200, 202, 205);
  text(s.metadata.university, 12);
  text('Simulador Interactivo de Gestión y Respuesta a Incidentes de Ciberseguridad', 12);
  y = 170;
  text(s.metadata.incident, 18);
  text('Participante: ' + (session.alias || 'Sin nombre'), 12);
  text('Generado: ' + generatedAt.toLocaleString('es-DO', { timeZone: 'America/Santo_Domingo' }), 10);
  text('Estado del ejercicio: ' + session.current.status, 10);
  y = 243;
  text(
    'Entorno completamente ficticio y educativo. Las ponderaciones no son métricas oficiales de NIST. Versión 1.2.0.',
    10,
  );
  doc.addPage();
  y = 28;
  doc.setTextColor(35, 45, 60);
  heading('1. Escenario y resumen ejecutivo');
  text(s.metadata.company + ' - ' + s.metadata.location);
  text(s.narrative);
  text(
    `${model.status === 'finalizado' ? 'Resultado final' : 'Evaluación provisional'}: ${model.evaluation.title}. Puntuación: ${model.evaluation.score}/100. Decisiones registradas: ${model.decisions.length}/7. Amenaza: ${model.threat}. Respaldo: ${model.backup}. Recuperación validada: ${model.recovered ? 'sí' : 'no'}.`,
  );
  table(
    ['Indicador', 'Inicial', 'Actual'],
    [
      ['Propagación', String(model.initial.propagation), String(model.final.propagation)],
      ['Impacto operativo', String(model.initial.impact), String(model.final.impact)],
      ['Preservación', String(model.initial.evidence), String(model.final.evidence)],
    ],
  );
  heading('2. Cronología');
  table(
    ['Hora narrativa', 'Evento'],
    model.timeline.map(t => [t.time, t.text]),
  );
  ensureRoom(105);
  heading('3. Decisiones y consecuencias');
  for (const [i, h] of model.decisions.entries()) {
    ensureRoom(85);
    heading(`${i + 1}. ${h.title}`);
    text('Justificación del participante: ' + h.justification);
    text('Consecuencia: ' + h.event);
    if (h.rationale !== h.event) text('Fundamento educativo: ' + h.rationale);
    table(
      ['Estado', 'Propagación', 'Impacto', 'Preservación'],
      [
        [
          'Anterior',
          String(h.before.metrics.propagation),
          String(h.before.metrics.impact),
          String(h.before.metrics.evidence),
        ],
        [
          'Posterior',
          String(h.after.metrics.propagation),
          String(h.after.metrics.impact),
          String(h.after.metrics.evidence),
        ],
      ],
    );
    text('Evidencias disponibles al decidir: ' + h.before.available.join(', '));
  }
  ensureRoom(95);
  heading('4. Evidencias disponibles al cierre');
  for (const e of model.evidence) {
    ensureRoom(75);
    heading(e.id + ' - ' + e.title);
    text(
      `${e.timestamp} | ${e.source} | ${e.asset} | ${e.severity} | ${e.assessment} | Confianza educativa ${e.confidence}%`,
    );
    text(e.description);
    text('Registro simulado: ' + e.log);
    text('Interpretación: ' + e.interpretation);
    text('MITRE: ' + (e.technique ?? 'Sin asociación suficiente'));
  }
  text('Evidencias perdidas: ' + (model.lost.join(', ') || 'Ninguna registrada'));
  heading('5. Activos afectados históricamente');
  table(
    ['Activo', 'Estado actual'],
    model.affected.map(a => [a.id, a.status]),
  );
  heading('6. Evaluación y lecciones aprendidas');
  text('Fortalezas:');
  model.evaluation.strengths.length
    ? model.evaluation.strengths.forEach(t => text('- ' + t))
    : text('No se registraron fortalezas según las reglas educativas.');
  text('Errores y riesgos:');
  model.evaluation.errors.length
    ? model.evaluation.errors.forEach(t => text('- ' + t))
    : text('No se registraron decisiones clasificadas como riesgo.');
  text('Compromisos y limitaciones:');
  model.evaluation.tradeoffs.forEach(t => text('- ' + t));
  text('Recomendaciones y lecciones:');
  model.evaluation.recommendations.forEach(t => text('- ' + t));
  heading('7. Evolución registrada');
  table(
    ['Hora', 'Paso', 'Propagación', 'Impacto', 'Preservación'],
    [session.history[0]?.before ?? session.current, ...session.history.map(h => h.after)].map(x => [
      narrativeTime(x.minutes),
      String(x.decisions),
      String(x.metrics.propagation),
      String(x.metrics.impact),
      String(x.metrics.evidence),
    ]),
  );
  ensureRoom(90);
  heading('8. Referencias');
  table(
    ['Fuente', 'Documentación oficial'],
    model.references.map(r => [r.title, r.url]),
  );
  text(
    'Puntuación = 0.40 x (100 - propagación) + 0.35 x (100 - impacto) + 0.25 x preservación. Condiciones críticas tienen prioridad. Este informe refleja únicamente la ruta simulada.',
  );
  const total = doc.getNumberOfPages();
  for (let p = 1; p <= total; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(p === 1 ? 180 : 90);
    if (p > 1) {
      doc.text('Cyber Crisis RD · ' + s.metadata.incident, 18, 15);
      doc.setDrawColor(210);
      doc.line(18, 19, 192, 19);
    }
    doc.text('PUCMM - Grupo 2 | Entorno simulado', 18, 286);
    doc.text(`${p} / ${total}`, 192, 286, { align: 'right' });
  }
  return doc;
}
export function downloadPdf(s: Scenario, session: Session) {
  createPdf(s, session).save('Cyber-Crisis-RD-INC-2026-001.pdf');
}
