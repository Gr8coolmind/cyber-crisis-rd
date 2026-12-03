import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import type { Session } from '../../types';
import { narrativeTime } from '../../engine/eventEngine';
import { Panel } from '../ui/Primitives';
export function EvolutionChart({ session }: { session: Session }) {
  const states = [session.history[0]?.before ?? session.current, ...session.history.map(h => h.after)];
  const data = states.map((s, i) => ({ step: i, time: narrativeTime(s.minutes), ...s.metrics }));
  return (
    <Panel
      title="Evolución del incidente"
      tag={<span className="muted small">{data.length} estados registrados</span>}
    >
      <div className="chart" aria-label="Evolución real de propagación, impacto y preservación">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 12, right: 16, left: -18, bottom: 0 }}>
            <CartesianGrid stroke="#2c2e32" strokeDasharray="3 5" vertical={false} />
            <XAxis dataKey="time" stroke="#9c9ea3" fontSize={11} />
            <YAxis domain={[0, 100]} stroke="#9c9ea3" fontSize={11} />
            <Tooltip contentStyle={{ background: '#222427', border: '0', borderRadius: 8 }} />
            <Legend />
            <Line
              isAnimationActive={false}
              type="linear"
              dataKey="propagation"
              name="Propagación"
              stroke="#E5484D"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
            <Line
              isAnimationActive={false}
              type="linear"
              dataKey="impact"
              name="Impacto"
              stroke="#F0B23E"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
            <Line
              isAnimationActive={false}
              type="linear"
              dataKey="evidence"
              name="Preservación"
              stroke="#46C58A"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <details>
        <summary>Ver datos de evolución</summary>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Hora</th>
                <th>Propagación</th>
                <th>Impacto</th>
                <th>Preservación</th>
              </tr>
            </thead>
            <tbody>
              {data.map(d => (
                <tr key={d.step}>
                  <td>{d.time}</td>
                  <td>{d.propagation}</td>
                  <td>{d.impact}</td>
                  <td>{d.evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </Panel>
  );
}
