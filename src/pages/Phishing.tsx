import { useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Paperclip, ShieldCheck, ShieldAlert, ArrowRight, RotateCcw, Undo2 } from 'lucide-react';
import { useSimulation } from '../store/simulationStore';
import { emails, type Email, type Response, type Verdict } from '../scenarios/phishing';
import { grade, radar, summarize, WEIGHTS, type PhishingResult } from '../engine/phishingEngine';
import { PageHeading } from '../components/ui/Primitives';
import { CertificateCard } from '../components/certificate/CertificateCard';
import { phishingCertificate } from '../services/certificateData';
import { orderSeed, reseedOrder, shuffled } from '../utils/order';

type Answer = { marked: string[]; verdict?: Verdict; response?: string; result?: PhishingResult };
type Answers = Record<string, Answer>;

const authLabel = { pass: 'pass', fail: 'fail', softfail: 'softfail', none: 'none' } as const;
const authWord = { pass: 'correcto', fail: 'fallido', softfail: 'dudoso', none: 'sin firma' } as const;

/** Hash corto y estable: dibuja el patrón del QR ilustrativo. */
const hash = (t: string) =>
  [...t].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);

export default function Phishing() {
  const [current, setCurrent] = useState(emails[0].id);
  const [answers, setAnswers] = useState<Answers>({});
  const [hoverLink, setHoverLink] = useState(false);
  const sessionName = useSimulation(st => st.session?.alias ?? '');
  const [name, setName] = useState(sessionName);
  const [seed, setSeed] = useState(orderSeed);
  const email = emails.find(e => e.id === current)!;
  const answer = answers[email.id] ?? { marked: [] };
  const done = Boolean(answer.result);
  const locked = Boolean(answer.verdict);
  const graded = emails.flatMap(e =>
    answers[e.id]?.result ? [{ email: e, result: answers[e.id].result! }] : [],
  );
  const summary = summarize(graded.map(g => g.result));
  const finished = graded.length === emails.length;

  const save = (a: Answer) => setAnswers({ ...answers, [email.id]: a });
  const toggle = (zone: string) => {
    if (locked) return;
    const marked = answer.marked.includes(zone)
      ? answer.marked.filter(z => z !== zone)
      : [...answer.marked, zone];
    save({ ...answer, marked });
  };
  const respond = (response: string) => {
    const result = grade(email, { verdict: answer.verdict!, marked: answer.marked, response });
    save({ ...answer, response, result });
  };
  const next = emails.find(e => !answers[e.id]?.result && e.id !== email.id);
  const open = (id: string) => {
    setCurrent(id);
    setHoverLink(false);
  };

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
    disabled: locked,
    onToggle: () => toggle(zone),
  });

  const certificate = useMemo(
    () =>
      finished
        ? phishingCertificate(
            name,
            emails.map(e => ({
              id: e.id,
              verdict: answers[e.id].verdict!,
              marked: answers[e.id].marked,
              response: answers[e.id].response,
              result: answers[e.id].result!,
            })),
          )
        : null,
    [finished, name, answers],
  );

  return (
    <>
      <PageHeading
        title="Laboratorio de phishing"
        description="Antes del ransomware hubo un correo. Revisa la bandeja de Finanzas, marca lo sospechoso, decide y responde."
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
        <li>
          <b>Marca</b> las partes del correo que te parezcan sospechosas.
        </li>
        <li>
          <b>Inspecciona</b> el destino real del enlace y los encabezados técnicos.
        </li>
        <li>
          <b>Clasifica</b> el correo: legítimo o phishing.
        </li>
        <li>
          <b>Responde</b>: elige qué harías a continuación.
        </li>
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
                onClick={() => open(e.id)}
              >
                <span className="inbox-from">{e.from.name}</span>
                <span className="inbox-subject">{e.subject}</span>
                <span className="inbox-state">
                  {r ? `${r.correct ? 'Acertaste' : 'Fallaste'} · ${r.points} pts` : e.date}
                </span>
              </button>
            );
          })}
        </nav>

        <article className="mail" data-ui aria-labelledby="mail-subject" key={email.id}>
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
              <dl className="mail-raw">
                <dt>Return-Path</dt>
                <dd>{email.returnPath}</dd>
                <dt>Received</dt>
                <dd>from {email.relay}</dd>
                <dt>Authentication-Results</dt>
                <dd>
                  <Zone {...zp('auth')}>
                    spf={authLabel[email.auth.spf]} dkim={authLabel[email.auth.dkim]} dmarc=
                    {authLabel[email.auth.dmarc]}
                  </Zone>
                </dd>
              </dl>
              <p className="mail-raw-note">
                SPF {authWord[email.auth.spf]} · DKIM {authWord[email.auth.dkim]} · DMARC{' '}
                {authWord[email.auth.dmarc]}. Comprueban el dominio que envía, no las intenciones de quien
                escribe.
              </p>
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
            {email.qr && (
              <Zone {...zp('qr')}>
                <span className="mail-qr">
                  <QrCode seed={email.id} />
                  <span>{email.qr.caption}</span>
                </span>
              </Zone>
            )}
            {email.attachment && (
              <Zone {...zp('attachment')}>
                <span className="mail-attachment">
                  <Paperclip size={16} /> {email.attachment.name} · {email.attachment.size}
                </span>
              </Zone>
            )}
            {email.quote && (
              <blockquote className="mail-quote">
                <cite>
                  El {email.quote.date}, {email.quote.from} escribió:
                </cite>
                <p>{email.quote.text}</p>
              </blockquote>
            )}
          </div>

          <footer className="mail-status" aria-live="polite">
            {email.link
              ? hoverLink
                ? [
                    'Destino real: ',
                    <span key="h" className="addr">
                      {email.link.href}
                    </span>,
                  ]
                : 'Pasa el cursor (o el foco) por el enlace para ver su destino real.'
              : email.qr
                ? 'Un código QR no muestra su destino: solo se ve al escanearlo, fuera de las protecciones del correo.'
                : 'Este correo no tiene enlaces.'}
          </footer>
        </article>

        <aside className="verdict" aria-label="Tu decisión" key={`${email.id}-${answer.verdict ?? 'x'}`}>
          {!answer.verdict && (
            <>
              <p className="verdict-count">
                <strong>{answer.marked.length}</strong>{' '}
                {answer.marked.length === 1 ? 'zona marcada' : 'zonas marcadas'}
              </p>
              {answer.marked.length === 0 && (
                <p className="verdict-hint">
                  Haz clic en las partes del correo que te parezcan sospechosas para marcarlas. Si te parece
                  legítimo, puedes clasificarlo sin marcar nada.
                </p>
              )}
              <p className="muted">
                Criterio: {WEIGHTS.verdict} puntos por la clasificación, {WEIGHTS.clues} repartidos entre los
                indicadores y {WEIGHTS.response} por la respuesta. Cada zona marcada sin indicador descuenta{' '}
                {WEIGHTS.falseAlarm}.
              </p>
              <div className="verdict-buttons">
                <button onClick={() => save({ ...answer, verdict: 'legit' })}>
                  <ShieldCheck size={18} /> Es legítimo
                </button>
                <button className="primary" onClick={() => save({ ...answer, verdict: 'phishing' })}>
                  <ShieldAlert size={18} /> Es phishing
                </button>
              </div>
            </>
          )}
          {answer.verdict && !done && (
            <>
              <p className="verdict-picked">
                Lo clasificaste como{' '}
                <strong>{answer.verdict === 'phishing' ? 'phishing' : 'legítimo'}</strong>.
              </p>
              <fieldset className="responses">
                <legend>¿Qué haces ahora?</legend>
                {shuffled(email.responses, r => r.id, seed, email.id).map(r => (
                  <button key={r.id} className="response" onClick={() => respond(r.id)}>
                    {r.text}
                  </button>
                ))}
              </fieldset>
              <button className="link-button" onClick={() => save({ marked: answer.marked })}>
                <Undo2 size={15} /> Cambiar clasificación
              </button>
            </>
          )}
          {done && (
            <Feedback
              email={email}
              result={answer.result!}
              response={email.responses.find(r => r.id === answer.response)}
            />
          )}
          {done &&
            (next ? (
              <button className="primary" onClick={() => open(next.id)}>
                Siguiente correo <ArrowRight size={18} />
              </button>
            ) : (
              <button
                className="primary"
                onClick={() => {
                  const end = document.getElementById('phish-end');
                  end?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  end?.focus({ preventScroll: true });
                }}
              >
                Ver tu resumen <ArrowRight size={18} />
              </button>
            ))}
        </aside>
      </div>

      {finished && certificate && (
        <section className="phish-end" id="phish-end" tabIndex={-1} aria-labelledby="phish-end-title">
          <div className="phish-end-head">
            <h2 id="phish-end-title">
              {summary.correct} de {emails.length} correos bien clasificados
            </h2>
            <p>
              {summary.average} puntos de media. {graded.filter(g => g.result.responseOk).length} de{' '}
              {emails.length} respuestas adecuadas.
            </p>
          </div>
          <div className="radar">
            <h3>Qué indicadores detectas</h3>
            {graded.every(g => g.result.found.length === 0) && (
              <p className="radar-empty">
                No marcaste ninguna zona, así que no hay indicadores contados. Repite la bandeja y haz clic
                sobre las partes sospechosas de cada correo antes de clasificarlo: valen 30 puntos por correo.
              </p>
            )}
            <ul>
              {radar(graded).map(r => (
                <li key={r.kind}>
                  <span>{r.label}</span>
                  <span className="radar-bar" aria-hidden="true">
                    <i style={{ transform: `scaleX(${r.found / r.total})` }} />
                  </span>
                  <b>
                    {r.found}/{r.total}
                  </b>
                </li>
              ))}
            </ul>
            <p className="muted small">
              La factura con macros es una puerta de entrada típica del ransomware. En la simulación gestionas
              lo que pasa cuando alguien sí la abrió.
            </p>
          </div>
          <label className="field phish-name">
            <span className="field-label">Tu nombre para la constancia</span>
            <input
              maxLength={60}
              value={name}
              autoComplete="off"
              onChange={e => setName(e.target.value)}
              placeholder="Como quieres que aparezca"
            />
          </label>
          <CertificateCard data={certificate} file="Constancia-Laboratorio-Phishing.pdf" />
          <div className="actions">
            <Link className="button" to="/">
              Ir al incidente <ArrowRight size={18} />
            </Link>
            <button
              onClick={() => {
                setAnswers({});
                setSeed(reseedOrder());
                open(emails[0].id);
                window.scrollTo({ top: 0 });
              }}
            >
              <RotateCcw size={16} /> Repetir la bandeja
            </button>
          </div>
        </section>
      )}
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

/**
 * Código QR ilustrativo: tiene los tres marcadores de posición de un QR real, pero el resto es
 * un patrón aleatorio fijo. No codifica ninguna dirección y no se puede escanear.
 */
function QrCode({ seed }: { seed: string }) {
  const n = 25;
  let h = hash(seed);
  const cells: [number, number][] = [];
  const finder = (x: number, y: number) => (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      h = Math.imul(h ^ (x * 31 + y), 2654435761) >>> 0;
      if (!finder(x, y) && h % 100 < 47) cells.push([x, y]);
    }
  const eye = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={7} height={7} />
      <rect x={x + 1} y={y + 1} width={5} height={5} fill="#fff" />
      <rect x={x + 2} y={y + 2} width={3} height={3} />
    </g>
  );
  return (
    <svg viewBox={`-2 -2 ${n + 4} ${n + 4}`} width="132" height="132" role="img" aria-label="Código QR">
      <rect x={-2} y={-2} width={n + 4} height={n + 4} fill="#fff" />
      <g fill="#111">
        {cells.map(([x, y]) => (
          <rect key={`${x}.${y}`} x={x} y={y} width={1.02} height={1.02} />
        ))}
        {eye(0, 0)}
        {eye(n - 7, 0)}
        {eye(0, n - 7)}
      </g>
    </svg>
  );
}

function Feedback({
  email,
  result,
  response,
}: {
  email: Email;
  result: PhishingResult;
  response?: Response;
}) {
  const best = email.responses.find(r => r.ok)!;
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
            ? 'Una zona marcada no era un indicador'
            : `${result.falseAlarms.length} zonas marcadas no eran indicadores`}
          : −{WEIGHTS.falseAlarm * result.falseAlarms.length} pts.
        </p>
      )}
      <div className={`response-check ${result.responseOk ? 'ok' : 'bad'}`}>
        <strong>{result.responseOk ? 'Buena respuesta' : 'Respuesta a revisar'}</strong>
        {response && <p>{response.why}</p>}
        {!result.responseOk && (
          <p>
            <b>Lo adecuado:</b> {best.text} {best.why}
          </p>
        )}
      </div>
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
