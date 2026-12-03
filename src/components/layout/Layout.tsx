import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Shield,
  LayoutDashboard,
  House,
  GitBranch,
  Fingerprint,
  ScanSearch,
  MessagesSquare,
  History,
  FileChartColumn,
  Info,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Clock3,
  CheckCircle2,
  TriangleAlert,
  X,
  Presentation,
  MailWarning,
} from 'lucide-react';
import { useSimulation } from '../../store/simulationStore';
import { narrativeTime } from '../../engine/eventEngine';
const nav = [
  { to: '/', label: 'Inicio', icon: House },
  { to: '/soc', label: 'Centro de operaciones', icon: LayoutDashboard },
  { to: '/simulacion', label: 'Simulación de incidentes', icon: GitBranch },
  { to: '/evidencias', label: 'Visor de evidencias', icon: Fingerprint },
  { to: '/inteligencia', label: 'Inteligencia y MITRE', icon: ScanSearch },
  { to: '/phishing', label: 'Laboratorio de phishing', icon: MailWarning },
  { to: '/asistente', label: 'Asistente SOC', icon: MessagesSquare },
  { to: '/revision', label: 'After-Action Review', icon: History },
  { to: '/informe', label: 'Informe final', icon: FileChartColumn },
  { to: '/acerca', label: 'Acerca del proyecto', icon: Info },
];
export function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const { session, saved, error, clearError, start } = useSimulation();
  const dialog = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [presenting, setPresenting] = useState(() => localStorage.getItem('ccrd-present') === '1');
  useEffect(() => {
    document.documentElement.toggleAttribute('data-present', presenting);
    localStorage.setItem('ccrd-present', presenting ? '1' : '0');
  }, [presenting]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'p' || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target;
      if (target instanceof Element && target.closest('input, textarea, select, [contenteditable="true"]'))
        return;
      setPresenting(x => !x);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => {
    document.title = `${nav.find(n => n.to === location.pathname)?.label ?? 'Vista no encontrada'} · Cyber Crisis RD`;
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <div className={`app-shell ${collapsed ? 'collapsed' : ''}`}>
      <a
        className="skip-link"
        href="#main"
        onClick={e => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Saltar al contenido
      </a>
      <aside className="sidebar">
        <NavLink to="/" className="brand" aria-label="Cyber Crisis RD, inicio">
          <div className="brand-mark">
            <Shield size={27} />
          </div>
          <div className="brand-text">
            <strong>
              Cyber Crisis<span> RD</span>
            </strong>
            <small>Simulador de incidentes</small>
          </div>
        </NavLink>
        <div className="sidebar-label">Espacio de trabajo</div>
        <nav aria-label="Navegación principal">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} aria-label={label} title={label}>
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="lab-label">
            <span className="status-dot" /> Laboratorio local
          </div>
          <p>
            PUCMM · Grupo 2<br />
            <small>Ciberinteligencia / v1.2.0</small>
          </p>
          <button
            className="collapse-button"
            onClick={() => setCollapsed(x => !x)}
            aria-label={collapsed ? 'Expandir menú' : 'Contraer menú'}
          >
            {collapsed ? (
              <PanelLeftOpen size={19} />
            ) : (
              <>
                <PanelLeftClose size={19} />
                <span>Contraer menú</span>
              </>
            )}
          </button>
        </div>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <div>
            <span className="topbar-title">Entorno simulado</span>
            <span className="topbar-separator">/</span>
            <span className="topbar-incident">INC-2026-001</span>
            {session?.alias && (
              <span className="topbar-analyst">
                <span className="topbar-separator">/</span>
                De turno: {session.alias}
              </span>
            )}
          </div>
          <div className="topbar-right">
            <span className="clock">
              <Clock3 size={15} />
              {session ? narrativeTime(session.current.minutes) : '08:15'} AST
            </span>
            <span className="save-state">
              <CheckCircle2 size={15} />
              {session ? (saved ? 'Guardado local' : 'En memoria') : 'Sin iniciar'}
            </span>
            <button
              className="icon-button"
              title="Modo presentación (P)"
              aria-label="Modo presentación"
              aria-pressed={presenting}
              onClick={() => setPresenting(x => !x)}
            >
              <Presentation size={17} />
            </button>
            {session && (
              <button
                className="icon-button"
                title="Reiniciar simulación"
                aria-label="Reiniciar simulación"
                onClick={() => dialog.current?.showModal()}
              >
                <RotateCcw size={17} />
              </button>
            )}
          </div>
        </header>
        <main id="main" tabIndex={-1}>
          {error && (
            <div className="notice error" role="alert">
              <TriangleAlert size={22} />
              <p>{error}</p>
              <button aria-label="Cerrar aviso" className="icon-button" onClick={clearError}>
                <X size={16} />
              </button>
            </div>
          )}
          <div className="route" key={location.pathname}>
            <Outlet />
          </div>
        </main>
        <footer>
          Cyber Crisis RD <span>PUCMM · Ciberinteligencia · Grupo 2</span>
          <span>100 % simulado / datos locales</span>
        </footer>
      </div>
      <dialog ref={dialog} className="reset-dialog">
        <h2>Reiniciar simulación</h2>
        <p>
          Se reemplazará el historial guardado en este navegador. Puedes cancelar y descargar el informe antes
          de comenzar otra sesión.
        </p>
        <div className="actions">
          <button
            className="danger"
            onClick={() => {
              start(session?.alias ?? '');
              dialog.current?.close();
              navigate('/soc');
            }}
          >
            Reiniciar y reemplazar
          </button>
          <button autoFocus onClick={() => dialog.current?.close()}>
            Cancelar
          </button>
        </div>
      </dialog>
    </div>
  );
}
