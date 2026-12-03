import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  type TooltipContentProps,
} from 'recharts';
import type { NameType, ValueType } from 'recharts/types/component/DefaultTooltipContent';
import type { Session } from '../../types';
import { narrativeTime } from '../../engine/eventEngine';
import { Panel } from '../ui/Primitives';

const series = [
  { key: 'propagation', name: 'Propagación', color: '#E5484D' },
  { key: 'impact', name: 'Impacto', color: '#F0B23E' },
  { key: 'evidence', name: 'Preservación', color: '#46C58A' },
] as const;

/** Inicio + siete decisiones: el eje es fijo para que la línea crezca hacia la derecha. */
const STEPS = 7;
const tickLabel = (step: number) => (step === 0 ? 'Inicio' : `D${step}`);

interface Point {
  step: number;
  time: string;
  propagation: number;
  impact: number;
  evidence: number;
}

function ChartTooltip({ active, payload }: TooltipContentProps<ValueType, NameType>) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload as Point;
  return (
    <div className="chart-tip">
      <strong>
        {tickLabel(p.step)} · {p.time}
      </strong>
      {series.map(s => (
        <span key={s.key}>
          <i style={{ background: s.color }} />
          {s.name} <b>{p[s.key]}</b>
        </span>
      ))}
    </div>
  );
}

export function EvolutionChart({ session }: { session: Session }) {
  const states = [session.history[0]?.before ?? session.current, ...session.history.map(h => h.after)];
  const data: Point[] = states.map((s, i) => ({ step: i, time: narrativeTime(s.minutes), ...s.metrics }));
  const now = data[data.length - 1];
  const first = data.length === 1;
  return (
    <Panel
      className="evolution"
      title="Evolución del incidente"
      tag={
        <span className="muted small">
          {data.length - 1} de {STEPS} decisiones
        </span>
      }
    >
      <ul className="chart-legend" aria-label="Valores actuales">
        {series.map(s => (
          <li key={s.key}>
            <i style={{ background: s.color }} aria-hidden="true" />
            {s.name}
            <b>{now[s.key]}</b>
          </li>
        ))}
      </ul>
      <div className="chart" role="img" aria-label="Evolución de propagación, impacto y preservación">
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 600, height: 252 }}>
          <LineChart data={data} margin={{ top: 14, right: 18, left: -18, bottom: 0 }}>
            <CartesianGrid stroke="#2c2e32" vertical={false} />
            <XAxis
              dataKey="step"
              type="number"
              domain={[0, STEPS]}
              ticks={[...Array(STEPS + 1).keys()]}
              tickFormatter={tickLabel}
              stroke="#3a3d42"
              tick={{ fill: '#9c9ea3', fontSize: 12 }}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              stroke="#3a3d42"
              tick={{ fill: '#9c9ea3', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <ReferenceLine
              y={65}
              stroke="#6e2f1c"
              strokeDasharray="4 4"
              label={{ value: 'umbral crítico', position: 'insideTopRight', fill: '#9c9ea3', fontSize: 12 }}
            />
            <ReferenceLine x={now.step} stroke="#3a3d42" />
            <Tooltip content={ChartTooltip} cursor={{ stroke: '#3a3d42' }} />
            {series.map(s => (
              <Line
                key={s.key}
                type="linear"
                dataKey={s.key}
                name={s.name}
                stroke={s.color}
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: '#1c1e20', strokeWidth: 2 }}
                activeDot={{ r: 5, strokeWidth: 0 }}
                isAnimationActive
                animationDuration={800}
                animationEasing="ease-out"
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
        {first && (
          <p className="chart-empty">
            La línea crece con cada decisión. Hoy solo existe el punto de partida, a las {now.time}.
          </p>
        )}
      </div>
      <details>
        <summary>Ver datos de evolución</summary>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Paso</th>
                <th>Hora</th>
                <th>Propagación</th>
                <th>Impacto</th>
                <th>Preservación</th>
              </tr>
            </thead>
            <tbody>
              {data.map(d => (
                <tr key={d.step}>
                  <td>{tickLabel(d.step)}</td>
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
