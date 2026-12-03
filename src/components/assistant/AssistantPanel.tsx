import { useState } from 'react';
import { Send, BookOpen } from 'lucide-react';
import { useSimulation } from '../../store/simulationStore';
import { scenario } from '../../scenarios';
import { assistantReply } from '../../services/assistantService';
import { Panel } from '../ui/Primitives';
export function AssistantPanel() {
  const session = useSimulation(s => s.session);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<
    {
      role: string;
      text: string;
    }[]
  >([]);
  if (!session) return null;
  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages(m => [
      ...m.slice(-18),
      { role: 'Tú', text },
      { role: 'Asistente SOC', text: assistantReply(scenario, session.current, text) },
    ]);
    setInput('');
  };
  return (
    <Panel title="Asistente SOC" tag={<BookOpen size={18} />}>
      <p className="small muted">
        Asistente educativo basado en reglas. Sin IA generativa ni servicios externos.
      </p>
      <div className="conversation" aria-live="polite">
        <div className="message">
          <strong>Asistente SOC</strong>
          <p>
            Te ayudo a interpretar lo observado. Pregunta por una evidencia disponible, un concepto o una
            pista contextual.
          </p>
        </div>
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.role === 'Tú' ? 'user' : ''}`}>
            <strong>{m.role}</strong>
            <p>{m.text}</p>
          </div>
        ))}
      </div>
      <div className="quick-prompts">
        {['Pista contextual', '¿Qué es EDR?', '¿Qué es IOC?'].map(q => (
          <button key={q} onClick={() => send(q)}>
            {q}
          </button>
        ))}
      </div>
      <form
        className="chat-form"
        onSubmit={e => {
          e.preventDefault();
          send(input);
        }}
      >
        <label className="sr-only" htmlFor="assistant-message">
          Consulta al asistente
        </label>
        <input
          id="assistant-message"
          maxLength={500}
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ej.: interpretar EV-005"
        />
        <button type="submit" aria-label="Enviar consulta" disabled={!input.trim()}>
          <Send size={18} />
        </button>
      </form>
    </Panel>
  );
}
