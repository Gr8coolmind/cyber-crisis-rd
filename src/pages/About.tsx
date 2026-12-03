import { scenario } from '../scenarios';
import { PageHeading, Panel } from '../components/ui/Primitives';
export default function About() {
  return (
    <>
      <PageHeading
        eyebrow="PROYECTO ACADÉMICO / VERSIÓN 1.1.0"
        title="Cyber Crisis RD"
        description="Simulador Interactivo de Gestión y Respuesta a Incidentes de Ciberseguridad."
      />
      <div className="two-grid">
        <Panel title="Identidad académica">
          <p>{scenario.metadata.university}</p>
          <p>Asignatura: Ciberinteligencia · Grupo 2</p>
          <p>República Dominicana</p>
          <p className="muted">
            No se incorporan nombres de integrantes ni logotipos institucionales no proporcionados.
          </p>
        </Panel>
        <Panel title="Alcance y privacidad">
          <p>
            Aplicación educativa local, sin backend, credenciales ni servicios de IA. Las decisiones no
            ejecutan comandos ni acciones de seguridad reales.
          </p>
          <p>
            El alias opcional y el historial se guardan en LocalStorage. Reiniciar reemplaza la sesión. Evita
            información personal sensible.
          </p>
        </Panel>
      </div>
      <Panel title="Fundamentación técnica">
        <p>
          NIST SP 800-61 Rev. 3 vincula la respuesta con la gestión del riesgo del CSF 2.0. MITRE describe
          comportamientos observables. La simulación traduce estos conceptos a ponderaciones educativas
          propias.
        </p>
        <ul>
          {scenario.references.map(r => (
            <li key={r.url}>
              <a href={r.url} target="_blank" rel="noreferrer">
                {r.title}
              </a>
            </li>
          ))}
        </ul>
        <p className="small muted">
          NIST y MITRE consultados durante la implementación. El acceso automatizado a CISA devolvió HTTP 403;
          su lectura y contraste por el equipo quedan pendientes. No se atribuyen a esas entidades las
          puntuaciones del simulador.
        </p>
      </Panel>
      <Panel title="Tecnología y reproducibilidad">
        <p>
          React, TypeScript estricto, Vite, Tailwind CSS, Zustand, React Router, Recharts, Lucide React, Zod,
          jsPDF, AutoTable y Vitest.
        </p>
        <p>
          El escenario reside en JSON. Las condiciones utilizan operadores permitidos; el motor es
          determinista. La recuperación de una sesión reproduce sus decisiones y rechaza estados
          inconsistentes.
        </p>
      </Panel>
    </>
  );
}
