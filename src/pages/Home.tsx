import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldAlert, Network, Search, ClipboardCheck } from 'lucide-react';
import { scenario } from '../scenarios';
import { useSimulation } from '../store/simulationStore';
import { Panel } from '../components/ui/Primitives';
import { RadarMap, initialAssets } from '../components/soc/RadarMap';

const ringAssets = scenario.infrastructure.assets.filter(a => a.type !== 'Firewall');
const compromised = ringAssets.filter(a => a.status === 'comprometido').length;
const suspicious = ringAssets.filter(a => a.status === 'sospechoso').length;
const aliases = ['Analista 01', 'Analista 02', 'Analista 03', 'Analista 04', 'Analista 05', 'Analista 06'];

export default function Home() {
    const { session, start } = useSimulation();
    const [alias, setAlias] = useState(aliases[0]);
    const [confirm, setConfirm] = useState(false);
    const navigate = useNavigate();
    const begin = () => { start(alias); navigate('/simulacion'); };
    return <>
        <div className="hero">
            <div className="hero-copy">
                <p className="alert-chip"><span className="ping-dot" aria-hidden="true"/>{scenario.metadata.incident} · {compromised} comprometido · {suspicious} sospechoso de {ringAssets.length} equipos</p>
                <h1>Contén el ransomware antes de que cruce la red<span>.</span></h1>
                <p className="hero-lead">{scenario.metadata.company}, {scenario.metadata.location}, 08:15. Asume el rol de analista SOC: tus 7 decisiones redibujan este mapa, qué se aísla, qué se pierde y qué evidencia sobrevive.</p>
                <fieldset className="alias-picker">
                    <legend>Elige tu alias de analista</legend>
                    <div className="alias-options">{aliases.map(a => <label key={a} className={alias === a ? 'selected' : ''}><input type="radio" name="alias" value={a} checked={alias === a} onChange={() => setAlias(a)}/>{a}</label>)}</div>
                </fieldset>
                <div className="actions">
                    <button className="primary hud" onClick={() => session ? setConfirm(true) : begin()}>Entrar al mando <ArrowRight size={17}/></button>
                    {session && <Link className="button" to="/simulacion">Continuar sesión · {session.current.decisions}/7</Link>}
                </div>
                {confirm && <div className="confirmation" role="alert"><p>Una nueva simulación reemplazará la sesión guardada. Descarga su informe si deseas conservarla.</p><button onClick={begin} className="danger">Reemplazar sesión</button><button onClick={() => setConfirm(false)}>Cancelar</button></div>}
                <dl className="hero-stats">
                    <div><dt>decisiones</dt><dd>07</dd></div>
                    <div><dt>evidencias</dt><dd>{String(scenario.evidence.length).padStart(2, '0')}</dd></div>
                    <div><dt>desenlaces</dt><dd>03</dd></div>
                </dl>
            </div>
            <RadarMap assets={initialAssets} sweep label="Mapa de la red al inicio del incidente"/>
        </div>
        <div className="three-grid">{[{ icon: Search, title: 'Investiga con criterio', text: 'Correlaciona registros, interpreta indicadores y distingue hechos de hipótesis.' }, { icon: Network, title: 'Gestiona consecuencias', text: 'Equilibra exposición, continuidad operativa y preservación forense.' }, { icon: ClipboardCheck, title: 'Defiende tus decisiones', text: 'Justifica cada intervención y revisa sus consecuencias en el informe final.' }].map(({ icon: Icon, title, text }) => <Panel key={title}><Icon className="accent"/><h2>{title}</h2><p className="muted">{text}</p></Panel>)}</div>
        <div className="two-grid"><Panel title="Tu organización"><h3>{scenario.metadata.company}</h3><p>{scenario.metadata.location}</p><p className="muted">Servicios comerciales y administrativos · 60 empleados · 45 estaciones · 4 servidores · 5 departamentos.</p><p>Directorio activo, recursos compartidos, firewall, respaldo y EDR simulados.</p></Panel><Panel title="Cómo participar"><ol className="instructions"><li>Explora el SOC y las evidencias disponibles.</li><li>Selecciona y justifica una intervención por momento.</li><li>Observa los cambios en el mapa y completa las siete decisiones.</li><li>Revisa alternativas en After-Action Review y descarga tu informe.</li></ol></Panel></div>
        <div className="notice"><ShieldAlert size={20}/><p><strong>Entorno completamente simulado.</strong> No se ejecuta malware ni se interactúa con infraestructura real. Los datos se guardan únicamente en este navegador.</p></div>
    </>;
}
