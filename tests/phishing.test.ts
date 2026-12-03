import { describe, it, expect } from 'vitest';
import { emails, headerZones } from '../src/scenarios/phishing';
import { grade, radar, summarize } from '../src/engine/phishingEngine';

const bodyZones = (id: string) =>
  emails
    .find(e => e.id === id)!
    .body.flat()
    .flatMap(s => (typeof s === 'string' ? [] : [s.zone]));

describe('laboratorio de phishing: datos', () => {
  it('tiene ids únicos y mezcla correos legítimos y maliciosos', () => {
    expect(new Set(emails.map(e => e.id)).size).toBe(emails.length);
    expect(emails.some(e => e.verdict === 'legit')).toBe(true);
    expect(emails.some(e => e.verdict === 'phishing')).toBe(true);
  });

  it('solo usa dominios reservados .example', () => {
    for (const e of emails) {
      const addresses = [e.from.address, e.to, e.replyTo, e.link?.href].filter(Boolean) as string[];
      for (const a of addresses) expect(a).toMatch(/\.example(\/|$)/);
    }
  });

  it('cada pista apunta a una zona que existe en su correo', () => {
    for (const e of emails) {
      const zones = new Set<string>([...headerZones, ...bodyZones(e.id)]);
      for (const c of e.clues) expect(zones.has(c.zone), `${e.id}: ${c.zone}`).toBe(true);
      if (e.clues.some(c => c.zone === 'link')) expect(e.link).toBeDefined();
      if (e.clues.some(c => c.zone === 'attachment')) expect(e.attachment).toBeDefined();
      if (e.clues.some(c => c.zone === 'replyTo')) expect(e.replyTo).toBeDefined();
    }
  });

  it('los correos maliciosos tienen pistas y técnica MITRE; los legítimos, ninguna pista', () => {
    for (const e of emails) {
      if (e.verdict === 'phishing') {
        expect(e.clues.length).toBeGreaterThan(0);
        expect(e.technique?.id).toMatch(/^T\d{4}/);
      } else expect(e.clues).toHaveLength(0);
    }
  });

  it('cada correo tiene tres respuestas y solo una adecuada', () => {
    for (const e of emails) {
      expect(e.responses, e.id).toHaveLength(3);
      expect(
        e.responses.filter(r => r.ok),
        e.id,
      ).toHaveLength(1);
      expect(new Set(e.responses.map(r => r.id)).size).toBe(3);
    }
  });

  it('los servidores de entrega usan IP de documentación (RFC 5737) y dominios .example', () => {
    for (const e of emails) {
      expect(e.relay).toMatch(/\.example \[(192\.0\.2|198\.51\.100|203\.0\.113)\.\d{1,3}\]$/);
      expect(e.returnPath).toMatch(/\.example$/);
    }
  });

  it('cubre técnicas variadas: QR, adjunto HTML, hilo comprometido y legítimos con plazo', () => {
    expect(emails.length).toBeGreaterThanOrEqual(10);
    expect(emails.some(e => e.qr)).toBe(true);
    expect(emails.some(e => e.attachment?.name.endsWith('.html'))).toBe(true);
    expect(emails.some(e => e.quote && e.verdict === 'phishing')).toBe(true);
    expect(emails.filter(e => e.verdict === 'legit').length).toBeGreaterThanOrEqual(3);
  });
});

describe('laboratorio de phishing: corrección', () => {
  const buzon = emails.find(e => e.id === 'buzon')!;
  const legit = emails.find(e => e.id === 'vacaciones')!;
  const ok = (e: typeof buzon) => e.responses.find(r => r.ok)!.id;
  const bad = (e: typeof buzon) => e.responses.find(r => !r.ok)!.id;

  it('da 100 con clasificación, todos los indicadores y la respuesta adecuada', () => {
    const r = grade(buzon, {
      verdict: 'phishing',
      marked: buzon.clues.map(c => c.zone),
      response: ok(buzon),
    });
    expect(r).toMatchObject({ correct: true, missed: [], falseAlarms: [], responseOk: true, points: 100 });
  });

  it('reparte 30 puntos entre indicadores y resta 10 por falsa alarma', () => {
    const r = grade(buzon, {
      verdict: 'phishing',
      marked: ['from', 'subject', 'link', 'link'],
      response: ok(buzon),
    });
    expect(r.found).toEqual(['from', 'subject', 'link']);
    expect(r.points).toBe(50 + 15 + 20);
    const noisy = grade(legit, { verdict: 'legit', marked: ['from'], response: ok(legit) });
    expect(noisy).toMatchObject({ correct: true, falseAlarms: ['from'], points: 90 });
  });

  it('una mala respuesta cuesta 20 puntos aunque la clasificación sea correcta', () => {
    const r = grade(buzon, {
      verdict: 'phishing',
      marked: buzon.clues.map(c => c.zone),
      response: bad(buzon),
    });
    expect(r).toMatchObject({ responseOk: false, points: 80 });
  });

  it('una clasificación equivocada nunca aprueba', () => {
    expect(grade(buzon, { verdict: 'legit', marked: [], response: bad(buzon) }).points).toBe(0);
    expect(grade(legit, { verdict: 'phishing', marked: [], response: bad(legit) }).points).toBe(0);
  });

  it('resume aciertos y promedio', () => {
    const results = [
      grade(buzon, { verdict: 'phishing', marked: buzon.clues.map(c => c.zone), response: ok(buzon) }),
      grade(legit, { verdict: 'phishing', marked: [] }),
    ];
    expect(summarize(results)).toEqual({ answered: 2, correct: 1, average: 50 });
  });

  it('agrupa los indicadores encontrados por familia', () => {
    const result = grade(buzon, { verdict: 'phishing', marked: ['from', 'link'], response: ok(buzon) });
    const r = radar([{ email: buzon, result }]);
    expect(r.find(x => x.kind === 'remitente')).toMatchObject({ found: 1, total: 2 });
    expect(r.find(x => x.kind === 'enlace')).toMatchObject({ found: 1, total: 1 });
    expect(r.reduce((t, x) => t + x.total, 0)).toBe(buzon.clues.length);
  });
});
