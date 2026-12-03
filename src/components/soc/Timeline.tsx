import type { Session } from '../../types';
import { timeline } from '../../engine/eventEngine';
import { Panel } from '../ui/Primitives';
export function Timeline({ session }: { session: Session }) {
  return (
    <Panel title="Registro de operaciones" tag={<span className="small muted">Tiempo narrativo</span>}>
      <ol className="timeline">
        {timeline(session).map((e, i) => (
          <li key={i}>
            <time>{e.time}</time>
            <p>{e.text}</p>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
