import { useState } from 'react';
import { Search, Fingerprint } from 'lucide-react';
import { scenario } from '../scenarios';
import { useSimulation } from '../store/simulationStore';
import { EmptySession, PageHeading, Panel, Badge } from '../components/ui/Primitives';
export default function Evidence() {
  const session = useSimulation(s => s.session);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Todas');
  const [selected, setSelected] = useState('');
  if (!session) return <EmptySession />;
  const state = session.current;
  const evidence = scenario.evidence.filter(e => state.available.includes(e.id));
  const filtered = evidence.filter(
    e =>
      (category === 'Todas' || e.category === category) &&
      `${e.id} ${e.title} ${e.asset} ${e.log}`.toLowerCase().includes(query.toLowerCase()),
  );
  const active = evidence.find(e => e.id === selected);
  return (
    <>
      <PageHeading
        eyebrow="INVESTIGACIÓN / REPOSITORIO FORENSE"
        title="Visor de evidencias"
        description={`${evidence.length} disponibles · ${state.lost.length} perdidas · registros exclusivamente ficticios`}
      />
      <Panel>
        <div className="filters">
          <label>
            <Search size={17} />
            <input
              aria-label="Buscar evidencia"
              placeholder="Buscar ID, activo o registro…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </label>
          <select aria-label="Categoría" value={category} onChange={e => setCategory(e.target.value)}>
            <option>Todas</option>
            {[...new Set(evidence.map(e => e.category))].map(c => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID / fuente</th>
                <th>Evidencia</th>
                <th>Activo</th>
                <th>Severidad</th>
                <th>Evaluación</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(e => (
                <tr key={e.id}>
                  <td>
                    <button className="text-button mono" onClick={() => setSelected(e.id)}>
                      {e.id}
                    </button>
                    <small className="block muted">{e.source}</small>
                  </td>
                  <td>{e.title}</td>
                  <td className="mono">{e.asset}</td>
                  <td>
                    <Badge tone={e.severity === 'crítica' ? 'red' : 'amber'}>{e.severity}</Badge>
                  </td>
                  <td>{e.assessment}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <p className="empty">No hay evidencias que coincidan con los filtros.</p>}
        </div>
      </Panel>
      {active ? (
        <Panel title={`${active.id} · ${active.title}`} tag={<Fingerprint size={20} />}>
          <div className="detail-grid">
            <p>
              <strong>Fecha y hora</strong>
              <br />
              {active.timestamp}
            </p>
            <p>
              <strong>Confianza educativa</strong>
              <br />
              {active.confidence}% · {active.assessment}
            </p>
            <p>
              <strong>Categoría</strong>
              <br />
              {active.category}
            </p>
            <p>
              <strong>MITRE ATT&CK</strong>
              <br />
              {active.technique ?? 'Sin asociación suficiente'}
            </p>
          </div>
          <p>{active.description}</p>
          <h3>Registro técnico simulado</h3>
          <pre>{active.log}</pre>
          <h3>Interpretación educativa</h3>
          <p>{active.interpretation}</p>
          <p className="muted small">Desbloqueo: {active.unlock}</p>
        </Panel>
      ) : (
        <p className="muted">Selecciona un ID para inspeccionar su registro técnico e interpretación.</p>
      )}
      <Panel title="Disponibilidad del repositorio">
        <div className="availability">
          {scenario.evidence
            .filter(e => !state.available.includes(e.id))
            .map(e => (
              <div key={e.id}>
                <span className="mono">{e.id}</span>
                <Badge tone={state.lost.includes(e.id) ? 'red' : 'neutral'}>
                  {state.lost.includes(e.id) ? 'Perdida' : 'No descubierta'}
                </Badge>
              </div>
            ))}
        </div>
        <p className="small muted">
          Los registros no descubiertos no se revelan antes de la investigación. Las pérdidas son permanentes
          durante esta sesión.
        </p>
      </Panel>
    </>
  );
}
