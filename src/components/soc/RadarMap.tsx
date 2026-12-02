import type { AssetStatus } from '../../types';
import { scenario } from '../../scenarios';

export const statusGlyph: Record<AssetStatus, string> = {
    operativo: '●',
    sospechoso: '◆',
    comprometido: '▲',
    aislado: '■',
    'en recuperación': '↻',
    recuperado: '✓'
};

const slug = (s: string) => s.replaceAll(' ', '-');
const all = scenario.infrastructure.assets;
const core = all.find(a => a.type === 'Firewall') ?? all[0];
const ring = all.filter(a => a.id !== core.id);
const positions = ring.map((_, i) => {
    const angle = (-90 + (i * 360) / ring.length) * (Math.PI / 180);
    return { x: 50 + 39 * Math.cos(angle), y: 50 + 39 * Math.sin(angle) };
});

/** Estados iniciales del escenario, para vistas sin sesión (p. ej. Inicio). */
export const initialAssets = Object.fromEntries(all.map(a => [a.id, a.status])) as Record<string, AssetStatus>;

/**
 * Mapa radial de la red. FW-CORE al centro; los demás activos en anillo.
 * `targets` solo marca a qué equipo apunta la intervención seleccionada (sin anticipar consecuencias).
 * `changed` resalta los equipos que cambiaron con la última decisión.
 */
export function RadarMap({ assets, targets = [], changed = [], sweep = false, label = 'Mapa de la red' }: {
    assets: Record<string, AssetStatus>;
    targets?: string[];
    changed?: string[];
    sweep?: boolean;
    label?: string;
}) {
    const statusOf = (id: string) => assets[id] ?? 'operativo';
    const node = (id: string, extra = '') => {
        const status = statusOf(id);
        const cls = ['radar-node', `status-${slug(status)}`, extra, targets.includes(id) ? 'target' : '', changed.includes(id) ? 'changed' : ''].filter(Boolean).join(' ');
        return { status, cls };
    };
    const c = node(core.id, 'core');
    return <figure className="radar" aria-label={label}>
        <div className="radar-ring r1" aria-hidden="true"/>
        <div className="radar-ring r2" aria-hidden="true"/>
        {sweep && <div className="radar-sweep" aria-hidden="true"/>}
        <svg className="radar-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {ring.map((a, i) => <line key={a.id} x1="50" y1="50" x2={positions[i].x} y2={positions[i].y} className={`link link-${slug(statusOf(a.id))}`} vectorEffect="non-scaling-stroke"/>)}
        </svg>
        <div className={c.cls} style={{ left: '50%', top: '50%' }} aria-hidden="true">
            <span className="node-glyph">{statusGlyph[c.status]}</span><strong>{core.id}</strong><small>{c.status}</small>
        </div>
        {ring.map((a, i) => {
            const n = node(a.id);
            return <div key={a.id} className={n.cls} style={{ left: `${positions[i].x}%`, top: `${positions[i].y}%` }} aria-hidden="true">
                <span className="node-glyph">{statusGlyph[n.status]}</span><strong>{a.id}</strong><small>{n.status}</small>
            </div>;
        })}
        <ul className="sr-only">
            {all.map(a => <li key={a.id}>{a.id} ({a.department}): {statusOf(a.id)}{targets.includes(a.id) ? '. Objetivo de la intervención seleccionada' : ''}{changed.includes(a.id) ? '. Cambió con la última decisión' : ''}</li>)}
        </ul>
        <figcaption className="radar-legend">
            {(Object.keys(statusGlyph) as AssetStatus[]).map(s => <span key={s} className={`status-${slug(s)}`}><i aria-hidden="true">{statusGlyph[s]}</i>{s}</span>)}
        </figcaption>
    </figure>;
}
