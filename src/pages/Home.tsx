import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { scenario } from '../scenarios';
import monumento from '../assets/img/monumento-santiago.jpg';
import { useSimulation } from '../store/simulationStore';

const facts = [
  { value: '08:15', note: 'AST, martes. Finanzas reporta el problema.' },
  { value: '7', note: 'decisiones, cada una con consecuencias.' },
  { value: '12', note: 'evidencias ficticias que puedes perder.' },
  { value: '3', note: 'desenlaces: éxito, parcial o crisis.' },
];

const stages = [
  { title: 'Respuesta inicial', note: 'Aislar, observar o reiniciar.' },
  { title: 'Alcance', note: '¿Un equipo o toda la red?' },
  { title: 'Preservación', note: 'Memoria, registros o nada.' },
  { title: 'Contención', note: 'Coordinada o parcial.' },
  { title: 'Respaldos', note: 'Verificar antes de confiar.' },
  { title: 'Erradicación', note: 'Integral o cosmética.' },
  { title: 'Recuperación', note: 'Restaurar o reinfectar.' },
];

export default function Home() {
  const { session, start } = useSimulation();
  const [name, setName] = useState(session?.alias ?? '');
  const [confirm, setConfirm] = useState(false);
  const [missing, setMissing] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const begin = () => {
    start(name);
    navigate('/soc');
  };
  const request = () => {
    if (name.trim().length < 2) {
      setMissing(true);
      field.current?.focus();
      return;
    }
    if (session) setConfirm(true);
    else begin();
  };
  return (
    <div className="home">
      <section className="statement" aria-labelledby="home-title">
        <h1 id="home-title" className="statement-title">
          <span>La próxima decisión</span>
          <span>cambia el incidente.</span>
        </h1>
        <div className="statement-foot">
          <p className="statement-lead">
            Eres analista SOC en una empresa de Santiago. Hay ransomware en Finanzas y tienes información
            incompleta. Investiga, decide y defiende cada paso.
          </p>
          <div className="statement-action">
            <form
              className="name-form"
              onSubmit={e => {
                e.preventDefault();
                request();
              }}
            >
              <label className="field">
                <span className="field-label">¿Cómo te llamas?</span>
                <input
                  id="participant-name"
                  ref={field}
                  maxLength={40}
                  value={name}
                  autoComplete="off"
                  aria-describedby="name-note"
                  aria-invalid={missing || undefined}
                  onChange={e => {
                    setName(e.target.value);
                    setMissing(false);
                  }}
                  placeholder="Tu nombre"
                />
              </label>
              <p id="name-note" className={`name-note ${missing ? 'is-missing' : ''}`}>
                {missing
                  ? 'Escribe tu nombre para empezar: con él te hablamos durante el incidente.'
                  : 'Solo para hablarte durante el incidente y ponerlo en tu constancia. No es un registro: se queda en este navegador.'}
              </p>
              <div className="actions">
                <button className="primary" type="submit">
                  Iniciar simulación <ArrowRight size={18} />
                </button>
                {session && (
                  <Link className="button" to="/soc">
                    Continuar · {session.current.decisions} de 7
                  </Link>
                )}
              </div>
            </form>
            {confirm && (
              <div className="confirmation" role="alert">
                <p>
                  Una nueva simulación reemplazará la sesión guardada. Descarga su informe si quieres
                  conservarla.
                </p>
                <button onClick={begin} className="danger">
                  Reemplazar sesión
                </button>
                <button onClick={() => setConfirm(false)}>Cancelar</button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="intro" aria-labelledby="intro-title">
        <div className="intro-text">
          <div className="intro-head">
            <h2 id="intro-title">Quisqueya Digital</h2>
            <p>
              {scenario.metadata.company} es ficticia: servicios comerciales en Santiago de los Caballeros, 60
              empleados, 45 estaciones, 4 servidores y cinco departamentos.
            </p>
          </div>
          <dl className="facts">
            {facts.map(f => (
              <div key={f.value}>
                <dt>{f.value}</dt>
                <dd>{f.note}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="intro-photo">
          <img
            src={monumento}
            width={960}
            height={1440}
            loading="lazy"
            decoding="async"
            alt="Estatua en el Monumento a los Héroes de la Restauración, con la ciudad de Santiago y las montañas al fondo"
          />
          <figcaption>Santiago de los Caballeros, donde ocurre el incidente.</figcaption>
        </figure>
      </section>

      <section className="stages" aria-labelledby="stages-title">
        <h2 id="stages-title">Siete momentos, un solo estado</h2>
        <ol className="stage-bar" data-ui>
          {stages.map((s, i) => (
            <li key={s.title} className={i === 0 ? 'is-alarm' : undefined}>
              <strong>{s.title}</strong>
              <span>{s.note}</span>
            </li>
          ))}
        </ol>
        <p className="stages-note">
          Las ramas convergen, pero no olvidan: un equipo reiniciado pierde su memoria para siempre y no se
          puede restaurar sobre una amenaza activa.
        </p>
      </section>

      <section className="alert-card" aria-labelledby="alert-title" data-ui>
        <div className="alert-meta">
          <span className="alert-dot" aria-hidden="true" />
          EDR · alerta crítica · INC-2026-001
        </div>
        <h2 id="alert-title">Finanzas no puede acceder a sus documentos.</h2>
        <p>{scenario.narrative}</p>
        <code className="alert-log">
          PC-FIN-01 → modificaciones masivas · estado: investigación pendiente
        </code>
      </section>

      <p className="simulated-note">
        <strong>Todo es simulado.</strong> No se ejecuta malware ni se toca infraestructura real; los datos
        viven solo en este navegador. ¿Primera vez? Prueba también el{' '}
        <Link to="/phishing">laboratorio de phishing</Link>.
      </p>
      <p className="credits">
        Foto:{' '}
        <a
          href="https://commons.wikimedia.org/w/index.php?curid=88744314"
          target="_blank"
          rel="noreferrer noopener"
        >
          «Santiago de los Caballeros - Monumento a los Héroes de la Restauración 0462»
        </a>
        , por Phyrexian,{' '}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer noopener">
          CC BY-SA 4.0
        </a>
        , vía Wikimedia Commons. Mostrada en escala de grises.
      </p>
    </div>
  );
}
