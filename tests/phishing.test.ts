import { describe, it, expect } from 'vitest';
import { emails, headerZones } from '../src/scenarios/phishing';
import { grade, summarize } from '../src/engine/phishingEngine';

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
});

describe('laboratorio de phishing: corrección', () => {
  const buzon = emails.find(e => e.id === 'buzon')!;
  const legit = emails.find(e => e.id === 'vacaciones')!;

  it('da 100 con veredicto correcto y todas las pistas', () => {
    const r = grade(buzon, { verdict: 'phishing', marked: buzon.clues.map(c => c.zone) });
    expect(r).toMatchObject({ correct: true, missed: [], falseAlarms: [], points: 100 });
  });

  it('reparte puntos por pistas encontradas y resta falsas alarmas', () => {
    const r = grade(buzon, { verdict: 'phishing', marked: ['from', 'subject', 'link', 'link'] });
    expect(r.found).toEqual(['from', 'subject', 'link']);
    expect(r.points).toBe(80);
    const noisy = grade(legit, { verdict: 'legit', marked: ['from'] });
    expect(noisy).toMatchObject({ correct: true, falseAlarms: ['from'], points: 90 });
  });

  it('un veredicto equivocado nunca aprueba', () => {
    expect(grade(buzon, { verdict: 'legit', marked: [] }).points).toBe(0);
    expect(grade(legit, { verdict: 'phishing', marked: [] }).points).toBe(0);
  });

  it('resume aciertos y promedio', () => {
    const results = [
      grade(buzon, { verdict: 'phishing', marked: buzon.clues.map(c => c.zone) }),
      grade(legit, { verdict: 'phishing', marked: [] }),
    ];
    expect(summarize(results)).toEqual({ answered: 2, correct: 1, average: 50 });
  });
});
