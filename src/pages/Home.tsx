import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldAlert, Network, Search, ClipboardCheck } from 'lucide-react';
import { scenario } from '../scenarios';
import { useSimulation } from '../store/simulationStore';
import { Panel, Badge } from '../components/ui/Primitives';
export default function Home() {
  const { session, start } = useSimulation();
  const [alias, setAlias] = useState('');
  const [confirm, setConfirm] = useState(false);
  const navigate = useNavigate();
  const begin = () => {
    start(alias);
    navigate('/soc');
  };
  return (
    <>
      <div className="hero">
        <div>
          <p className="eyebrow">PUCMM / CIBERINTELIGENCIA / GRUPO 2</p>
          <Badge tone="cyan">LABORATORIO DE RESPUESTA A INCIDENTES</Badge>
          <h1>
            La próxima decisión
            <br />
            cambia el incidente<span>.</span>
          </h1>
          <p className="hero-sub">Cyber Crisis RD</p>
          <p>Simulador Interactivo de Gestión y Respuesta a Incidentes de Ciberseguridad.</p>
          <p className="muted">
            Asume el rol de analista SOC. Investiga un ataque de ransomware, protege la evidencia y recupera
            la operación de una empresa dominicana.
          </p>
          <label className="field">
            <span className="field-label">
              Alias del participante <span className="muted">(opcional)</span>
            </span>
            <input
              maxLength={60}
              value={alias}
              onChange={e => setAlias(e.target.value)}
              placeholder="Ej.: Analista 02 · no uses datos sensibles"
            />
          </label>
          <div className="actions">
            <button className="primary" onClick={() => (session ? setConfirm(true) : begin())}>
              Iniciar simulación <ArrowRight size={17} />
            </button>
            {session && (
              <Link className="button" to="/soc">
                Continuar sesión · {session.current.decisions}/7
              </Link>
            )}
          </div>
          {confirm && (
            <div className="confirmation" role="alert">
              <p>
                Una nueva simulación reemplazará la sesión guardada. Descarga su informe si deseas
                conservarla.
              </p>
              <button onClick={begin} className="danger">
                Reemplazar sesión
              </button>
              <button onClick={() => setConfirm(false)}>Cancelar</button>
            </div>
          )}
        </div>
        <div className="incident-brief">
          <div className="brief-head">
            <ShieldAlert size={28} />
            <span>ESCENARIO 01 / RANSOMWARE</span>
          </div>
          <div className="brief-time">
            08:15<span> AST · Santiago, RD</span>
          </div>
          <h2>Finanzas no puede acceder a sus documentos.</h2>
          <p>{scenario.narrative}</p>
          <div className="brief-log">
            <span>EDR / ALERTA CRÍTICA</span>
            <code>
              PC-FIN-01 → modificaciones masivas
              <br />
              Estado: investigación pendiente
            </code>
          </div>
          <div className="brief-stats">
            <div>
              <strong>07</strong>
              <span>decisiones</span>
            </div>
            <div>
              <strong>12</strong>
              <span>evidencias</span>
            </div>
            <div>
              <strong>03</strong>
              <span>desenlaces</span>
            </div>
          </div>
        </div>
      </div>
      <div className="three-grid">
        {[
          {
            icon: Search,
            title: 'Investiga con criterio',
            text: 'Correlaciona registros, interpreta indicadores y distingue hechos de hipótesis.',
          },
          {
            icon: Network,
            title: 'Gestiona consecuencias',
            text: 'Equilibra exposición, continuidad operativa y preservación forense.',
          },
          {
            icon: ClipboardCheck,
            title: 'Defiende tus decisiones',
            text: 'Justifica cada intervención y revisa sus consecuencias en el informe final.',
          },
        ].map(({ icon: Icon, title, text }) => (
          <Panel key={title}>
            <Icon className="accent" />
            <h2>{title}</h2>
            <p className="muted">{text}</p>
          </Panel>
        ))}
      </div>
      <div className="two-grid">
        <Panel title="Tu organización">
          <h3>{scenario.metadata.company}</h3>
          <p>{scenario.metadata.location}</p>
          <p className="muted">
            Servicios comerciales y administrativos · 60 empleados · 45 estaciones · 4 servidores · 5
            departamentos.
          </p>
          <p>Directorio activo, recursos compartidos, firewall, respaldo y EDR simulados.</p>
        </Panel>
        <Panel title="Cómo participar">
          <ol className="instructions">
            <li>Explora el SOC y las evidencias disponibles.</li>
            <li>Selecciona y justifica una intervención por momento.</li>
            <li>Observa los cambios y completa las siete decisiones.</li>
            <li>Revisa alternativas en After-Action Review y descarga tu informe.</li>
          </ol>
        </Panel>
      </div>
      <div className="notice">
        <ShieldAlert size={20} />
        <p>
          <strong>Entorno completamente simulado.</strong> No se ejecuta malware ni se interactúa con
          infraestructura real. Los datos se guardan únicamente en este navegador.
        </p>
      </div>
    </>
  );
}
