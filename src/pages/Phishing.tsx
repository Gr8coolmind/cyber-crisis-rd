import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Paperclip, ShieldCheck, ShieldAlert, ArrowRight, RotateCcw, Award } from 'lucide-react';
import { useSimulation } from '../store/simulationStore';
import { emails, type Email, type Verdict } from '../scenarios/phishing';
import { grade, summarize, type PhishingResult } from '../engine/phishingEngine';
import { PageHeading } from '../components/ui/Primitives';

type Answers = Record<string, { marked: string[]; verdict?: Verdict; result?: PhishingResult }>;

const authLabel = { pass: 'correcto', fail: 'fallido', softfail: 'dudoso', none: 'sin firma' } as const;

export default function Phishing() {
  const [current, setCurrent] = useState(emails[0].id);
  const [answers, setAnswers] = useState<Answers>({});
  const [hoverLink, setHoverLink] = useState(false);
  const sessionAlias = useSimulation(st => st.session?.alias ?? '');
  const [alias, setAlias] = useState(sessionAlias);
  const certificate = async () => {
    const c = await import('../services/certificate');
    const done = emails.map(e => ({ id: e.id, ...answers[e.id], result: answers[e.id].result! }));
    c.downloadCertificate(
      c.phishingCertificate(
        alias,
        done.map(d => ({ id: d.id, verdict: d.verdict!, marked: d.marked, result: d.result })),
      ),
      'Constancia-Laboratorio-Phishing.pdf',
    );
  };
  const email = emails.find(e => e.id === current)!;
  const answer = answers[email.id] ?? { marked: [] };
  const done = Boolean(answer.result);
  const results = emails.flatMap(e => (answers[e.id]?.result ? [answers[e.id].result!] : []));
  const summary = summarize(results);

  const toggle = (zone: string) => {
    if (done) return;
    const marked = answer.marked.includes(zone)
      ? answer.marked.filter(z => z !== zone)
      : [...answer.marked, zone];
    setAnswers({ ...answers, [email.id]: { ...answer, marked } });
  };
  const decide = (verdict: Verdict) => {
    const result = grade(email, { verdict, marked: answer.marked });
    setAnswers({ ...answers, [email.id]: { ...answer, verdict, result } });
  };
  const next = emails.find(e => !answers[e.id]?.result && e.id !== email.id);

  /** Estado visual de una zona: marcada por el participante y, tras decidir, si era pista o no. */
  const zoneClass = (zone: string) => {
    const marked = answer.marked.includes(zone);
    if (!done) return marked ? 'zone is-marked' : 'zone';
    const isClue = email.clues.some(c => c.zone === zone);
    if (isClue) return marked ? 'zone is-found' : 'zone is-missed';
    return marked ? 'zone is-false' : 'zone';
  };
  const zp = (zone: string) => ({
    className: zoneClass(zone),
    pressed: answer.marked.includes(zone),
    disabled: done,
    onToggle: () => toggle(zone),
  });

  return (
    <>
      <PageHeading
        title="Laboratorio de phishing"
        description="Antes del ransomware hubo un correo. Revisa la bandeja de Finanzas, marca lo sospechoso y decide."
        action={
          <p className="phish-score" aria-live="polite">
            <strong>
              {summary.correct}/{emails.length}
            </strong>
            aciertos · {summary.answered ? `${summary.average} pts de media` : 'sin respuestas'}
          </p>
        }
      />
      <ol className="phish-steps">
        <li>Haz clic en las partes del correo que te parezcan sospechosas.</li>
        <li>Pasa el cursor por el enlace para ver a dónde lleva de verdad.</li>
        <li>Decide si es legítimo o phishing y lee la explicación.</li>
      </ol>

      <div className="phish-layout">
        <nav className="inbox" aria-label="Bandeja de entrada" data-ui>
          {emails.map(e => {
            const r = answers[e.id]?.result;
            return (
              <button
                key={e.id}
                type="button"
                className={`inbox-item ${e.id === current ? 'is-open' : ''} ${r ? (r.correct ? 'is-right' : 'is-wrong') : ''}`}
                aria-current={e.id === current}
                onClick={() => {
                  setCurrent(e.id);
                  setHoverLink(false);
                }}
              >
                <span className="inbox-from">{e.from.name}</span>
                <span className="inbox-subject">{e.subject}</span>
                <span className="inbox-state">{r ? (r.correct ? 'Acertaste' : 'Fallaste') : e.date}</span>
              </button>
            );
          })}
        </nav>

        <article className="mail" data-ui aria-labelledby="mail-subject">
          <header className="mail-head">
            <h2 id="mail-subject">
              <Zone {...zp('subject')}>{email.subject}</Zone>
            </h2>
            <dl>
              <dt>De</dt>
              <dd>
                <Zone {...zp('from')}>
                  {email.from.name} <span className="addr">&lt;{email.from.address}&gt;</span>
                </Zone>
              </dd>
              {email.replyTo && (
                <>
                  <dt>Responder a</dt>
                  <dd>
                    <Zone {...zp('replyTo')}>
                      <span className="addr">{email.replyTo}</span>
                    </Zone>
                  </dd>
                </>
              )}
              <dt>Para</dt>
              <dd className="addr">{email.to}</dd>
              <dt>Fecha</dt>
              <dd>{email.date}</dd>
            </dl>
            <details className="mail-auth">
              <summary>Ver encabezados técnicos</summary>
              <Zone {...zp('auth')}>
                SPF {authLabel[email.auth.spf]} · DKIM {authLabel[email.auth.dkim]} · DMARC{' '}
                {authLabel[email.auth.dmarc]}
              </Zone>
            </details>
          </header>

          <div className="mail-body">
            {email.body.map((para, i) => (
              <p key={i}>
                {para.map((seg, j) =>
                  typeof seg === 'string' ? (
                    <span key={j}>
                      {seg}
                      {/* Dos líneas de texto seguidas (una firma) van en renglones distintos. */}
                      {typeof para[j + 1] === 'string' ? <br /> : ' '}
                    </span>
                  ) : (
                    <Zone key={j} {...zp(seg.zone)}>
                      {seg.text}
                    </Zone>
                  ),
                )}
              </p>
            ))}
            {email.link && (
              <p>
                <span
                  onMouseEnter={() => setHoverLink(true)}
                  onMouseLeave={() => setHoverLink(false)}
                  onFocus={() => setHoverLink(true)}
                  onBlur={() => setHoverLink(false)}
                >
                  <Zone {...zp('link')}>
                    <span className="mail-link">{email.link.label}</span>
                  </Zone>
                </span>
              </p>
            )}
            {email.attachment && (
              <Zone {...zp('attachment')}>
                <span className="mail-attachment">
                  <Paperclip size={16} /> {email.attachment.name} · {email.attachment.size}
                </span>
              </Zone>
            )}
          </div>

          <footer className="mail-status" aria-live="polite">
            {email.link ? (
              hoverLink ? (
                <>
                  Destino real: <span className="addr">{email.link.href}</span>
                </>
              ) : (
                'Pasa el cursor (o el foco) por el enlace para ver su destino real.'
              )
            ) : (
              'Este correo no tiene enlaces.'
            )}
          </footer>
        </article>

        <aside className="verdict" aria-label="Tu decisión">
          {!done ? (
            <>
              <p className="verdict-count">
                <strong>{answer.marked.length}</strong>{' '}
                {answer.marked.length === 1 ? 'zona marcada' : 'zonas marcadas'}
              </p>
              <p className="muted">
                Criterio: 60 puntos por el veredicto y 40 repartidos entre los indicadores encontrados. Cada
                zona marcada sin indicador descuenta 10.
              </p>
              <div className="verdict-buttons">
                <button onClick={() => decide('legit')}>
                  <ShieldCheck size={18} /> Es legítimo
                </button>
                <button className="primary" onClick={() => decide('phishing')}>
                  <ShieldAlert size={18} /> Es phishing
                </button>
              </div>
            </>
          ) : (
            <Feedback email={email} result={answer.result!} />
          )}
          {done &&
            (next ? (
              <button className="primary" onClick={() => setCurrent(next.id)}>
                Siguiente correo <ArrowRight size={18} />
              </button>
            ) : (
              <div className="phish-end">
                <p>
                  Bandeja completa:{' '}
                  <strong>
                    {summary.correct} de {emails.length}
                  </strong>{' '}
                  correctos, {summary.average} puntos de media.
                </p>
                <p className="muted">
                  Un adjunto como la factura con macros es una puerta de entrada típica del ransomware. Ahora
                  gestiona lo que pasa cuando alguien sí la abrió.
                </p>
                <label className="field">
                  <span className="field-label">Tu nombre para la constancia</span>
                  <input
                    maxLength={60}
                    value={alias}
                    autoComplete="off"
                    onChange={e => setAlias(e.target.value)}
                    placeholder="Como quieres que aparezca"
                  />
                </label>
                <div className="actions">
                  <button className="primary" onClick={certificate}>
                    <Award size={18} /> Descargar constancia
                  </button>
                  <Link className="button" to="/">
                    Ir al incidente <ArrowRight size={18} />
                  </Link>
                  <button
                    onClick={() => {
                      setAnswers({});
                      setCurrent(emails[0].id);
                    }}
                  >
                    <RotateCcw size={16} /> Repetir
                  </button>
                </div>
              </div>
            ))}
        </aside>
      </div>
    </>
  );
}

/** Zona marcable: un span en línea para que el texto del correo fluya con normalidad. */
function Zone(props: {
  className: string;
  pressed: boolean;
  disabled: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <span
      role="button"
      tabIndex={props.disabled ? -1 : 0}
      className={props.className}
      aria-pressed={props.pressed}
      aria-disabled={props.disabled}
      onClick={props.onToggle}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          props.onToggle();
        }
      }}
    >
      {props.children}
    </span>
  );
}

function Feedback({ email, result }: { email: Email; result: PhishingResult }) {
  return (
    <div className="feedback-card">
      <p className={`feedback-verdict ${result.correct ? 'ok' : 'bad'}`}>
        {result.correct ? 'Correcto' : 'Incorrecto'}:{' '}
        {email.verdict === 'phishing' ? 'es phishing' : 'es legítimo'}
        <span>{result.points} pts</span>
      </p>
      {email.clues.length > 0 && (
        <ul className="clue-list">
          {email.clues.map(c => (
            <li key={c.zone} className={result.found.includes(c.zone) ? 'found' : 'missed'}>
              <strong>
                {result.found.includes(c.zone) ? 'Encontrada' : 'Se te pasó'} · {c.title}
              </strong>
              <span>{c.explain}</span>
            </li>
          ))}
        </ul>
      )}
      {result.falseAlarms.length > 0 && (
        <p className="muted">
          {result.falseAlarms.length === 1
            ? 'Una zona marcada no era'
            : `${result.falseAlarms.length} zonas marcadas no eran`}{' '}
          sospechosa{result.falseAlarms.length === 1 ? '' : 's'}.
        </p>
      )}
      <p className="lesson">{email.lesson}</p>
      {email.technique && (
        <p className="muted">
          MITRE ATT&amp;CK{' '}
          <a
            href={`https://attack.mitre.org/techniques/${email.technique.id.replace('.', '/')}/`}
            target="_blank"
            rel="noreferrer noopener"
          >
            {email.technique.id}
          </a>{' '}
          · {email.technique.name}
        </p>
      )}
    </div>
  );
}
