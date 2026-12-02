import { useState } from 'react';
import { useSimulation } from '../store/simulationStore';
import { scenario } from '../scenarios';
import { EmptySession, PageHeading, Panel } from '../components/ui/Primitives';
import { Metrics } from '../components/soc/Metrics';
import { DecisionPanel } from '../components/simulation/DecisionPanel';
import { Timeline } from '../components/soc/Timeline';
import { RadarMap } from '../components/soc/RadarMap';

const assetIds = scenario.infrastructure.assets.map(a => a.id);

/** Equipos que la intervención nombra en su propio texto: marca el objetivo sin revelar consecuencias. */
function targetsOf(situationId: string | null, optionId: string) {
    const option = scenario.situations.find(s => s.id === situationId)?.options.find(o => o.id === optionId);
    if (!option) return [];
    const text = `${option.title} ${option.description}`;
    return assetIds.filter(id => text.includes(id));
}

export default function Simulation() {
    const session = useSimulation(s => s.session);
    const [selected, setSelected] = useState('');
    if (!session)
        return <EmptySession />;
    const state = session.current;
    const latest = session.history.at(-1);
    const changed = latest ? assetIds.filter(id => latest.before.assets[id] !== latest.after.assets[id]) : [];
    return <>
        <PageHeading eyebrow="SIMULACIÓN / MESA DE RESPUESTA" title="Cada intervención deja una huella" description="Elige una intervención: el mapa marca su objetivo. El reloj es narrativo; no hay penalización por leer."/>
        <div className="command-grid">
            <div className="stack">
                <Metrics state={state}/>
                <Panel title="Mapa de la red" tag={<span className="small muted">{changed.length ? `${changed.length} cambio(s) en la última decisión` : 'Estado inicial'}</span>}>
                    <RadarMap key={state.decisions} assets={state.assets} targets={targetsOf(state.situation, selected)} changed={changed}/>
                </Panel>
                <Timeline session={session}/>
            </div>
            <div className="stack sticky-col">
                <DecisionPanel key={state.situation} onSelect={setSelected}/>
            </div>
        </div>
    </>;
}
