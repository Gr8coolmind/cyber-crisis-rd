import type { Session } from '../types';
export function narrativeTime(minutes: number) {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}
export function timeline(session: Session) {
  return [
    {
      time: narrativeTime((session.history[0]?.before ?? session.current).minutes),
      text: 'Se registra el incidente y comienza la investigación.',
    },
    ...session.history.map(h => ({ time: narrativeTime(h.after.minutes), text: h.event })),
  ];
}
