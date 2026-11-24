import { scenarioSchema, type Scenario } from '../types';
export function validateScenario(input: unknown): Scenario {
    const s = scenarioSchema.parse(input);
    const unique = (ids: string[], kind: string) => {
        if (new Set(ids).size !== ids.length)
            throw Error(`ID duplicado: ${kind}`);
    };
    unique(s.situations.map(x => x.id), 'situación');
    unique(s.infrastructure.assets.map(x => x.id), 'activo');
    unique(s.evidence.map(x => x.id), 'evidencia');
    unique(s.situations.flatMap(x => x.options.map(o => o.id)), 'opción');
    const has = (id: string, ids: string[], kind: string) => {
        if (!ids.includes(id))
            throw Error(`Referencia inválida: ${kind} ${id}`);
    };
    const assets = s.infrastructure.assets.map(x => x.id), ev = s.evidence.map(x => x.id), nodes = s.situations.map(x => x.id);
    const flags = [...new Set(s.situations.flatMap(n => n.options.flatMap(o => Object.keys(o.effects.flags))))];
    const conditions = s.situations.flatMap(n => n.options.flatMap(o => [...o.requires, ...o.branches.flatMap(b => b.when)])).concat(s.hints.flatMap(h => h.when));
    for (const c of conditions) {
        if (c.field === 'flag') {
            if (!c.key)
                throw Error('Condición sin identificador de flag');
            has(c.key, flags, 'flag');
        }
        else if (c.key !== undefined)
            throw Error('Clave extra en condición no relacionada con flags');
        if (['gte', 'lte'].includes(c.op) && (!['propagation', 'impact', 'evidence', 'decisions'].includes(c.field) || typeof c.value !== 'number'))
            throw Error('Comparación numérica incompatible');
        if (['flag', 'contained', 'eradicated', 'recovered'].includes(c.field) && typeof c.value !== 'boolean')
            throw Error('Condición booleana incompatible');
    }
    const reservedKeys = ['__proto__', 'prototype', 'constructor'];
    if ([...assets, ...flags].some(id => reservedKeys.includes(id)))
        throw Error('Identificador reservado');
    has(s.initial.situation, nodes, 'inicio');
    if (s.situations.find(x => x.id === s.initial.situation)?.stage !== 1)
        throw Error('El inicio debe ser etapa 1');
    s.initial.evidence.forEach(id => has(id, ev, 'evidencia'));
    s.initial.affected.forEach(id => has(id, assets, 'activo'));
    s.evidence.forEach(e => {
        has(e.asset, assets, 'activo');
        if (e.technique)
            has(e.technique, s.techniques.map(t => t.id), 'técnica');
    });
    for (const node of s.situations)
        for (const o of node.options) {
            if (Object.values(o.effects.delta).every(v => v === 0))
                throw Error('Decisión sin consecuencias');
            [...o.effects.affected, ...o.effects.assets.map(a => a.id)].forEach(id => has(id, assets, 'activo'));
            [...o.effects.unlock, ...o.effects.lose].forEach(id => has(id, ev, 'evidencia'));
            for (const next of [o.next, ...o.branches.map(b => b.next)]) {
                if (next === null) {
                    if (node.stage !== 7)
                        throw Error('Final prematuro');
                }
                else {
                    has(next, nodes, 'situación');
                    if (s.situations.find(n => n.id === next)?.stage !== node.stage + 1)
                        throw Error('Transición no consecutiva');
                }
            }
            if (node.stage === 7 && (o.next !== null || o.branches.length))
                throw Error('La etapa 7 debe finalizar');
        }
    s.reference.forEach(id => has(id, s.situations.flatMap(x => x.options.map(o => o.id)), 'referencia'));
    return s;
}
