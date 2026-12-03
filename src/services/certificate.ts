import { jsPDF } from 'jspdf';
import { issuedDate, type CertificateData } from './certificateData';

export {
  certificateCode,
  ransomwareCertificate,
  phishingCertificate,
  type CertificateData,
} from './certificateData';

/** Constancia apaisada A4 en la paleta de la aplicación: grafito y naranja de seguridad. */
export function createCertificate(data: CertificateData) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const W = 297,
    H = 210,
    left = 24;
  doc.setProperties({
    title: 'Constancia de finalización - Cyber Crisis RD',
    subject: data.scenario,
    author: 'Grupo 2 - PUCMM',
    creator: 'Cyber Crisis RD 1.1.0',
  });
  const clean = (t: string) => t.replace(/[–—]/g, '-').replace(/→/g, '->');

  doc.setFillColor(24, 25, 27);
  doc.rect(0, 0, W, H, 'F');
  doc.setFillColor(255, 74, 31);
  doc.rect(0, 0, 8, H, 'F');

  doc.setTextColor(156, 158, 163);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('Cyber Crisis RD  ·  PUCMM  ·  Ciberinteligencia  ·  Grupo 2', left, 26);

  doc.setTextColor(239, 240, 241);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(40);
  doc.text('Constancia de finalización', left, 54);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  doc.setTextColor(200, 202, 205);
  doc.text('Se deja constancia de que', left, 74);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(30);
  doc.setTextColor(255, 74, 31);
  doc.text(clean(data.alias.trim() || 'Participante'), left, 90, { maxWidth: W - left * 2 });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  doc.setTextColor(200, 202, 205);
  doc.text('completó el escenario', left, 104);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(239, 240, 241);
  doc.setFontSize(18);
  doc.text(clean(data.scenario), left, 114, { maxWidth: W - left * 2 });

  const boxY = 130;
  const cols: [string, string][] = [
    ['Resultado', data.result],
    ['Puntuación', data.score],
    ['Fecha', issuedDate(data.issuedAt)],
  ];
  const colW = (W - left * 2) / 3;
  cols.forEach(([label, value], i) => {
    const x = left + i * colW;
    doc.setFillColor(34, 36, 39);
    doc.rect(x, boxY, colW - 4, 30, 'F');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(156, 158, 163);
    doc.text(label, x + 6, boxY + 9);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(239, 240, 241);
    doc.text(doc.splitTextToSize(clean(value), colW - 16) as string[], x + 6, boxY + 18);
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(200, 202, 205);
  doc.text(clean(data.detail), left, 172, { maxWidth: W - left * 2 - 70 });

  doc.setFont('courier', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(255, 74, 31);
  doc.text(data.code, W - left, 172, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(156, 158, 163);
  doc.text('Código de verificación', W - left, 178, { align: 'right' });

  doc.setFontSize(9);
  doc.text(
    'Constancia educativa de participación en un entorno 100 % simulado. No es una certificación ni acredita competencias profesionales.',
    left,
    196,
  );
  return doc;
}

export function downloadCertificate(data: CertificateData, file: string) {
  createCertificate(data).save(file);
}
