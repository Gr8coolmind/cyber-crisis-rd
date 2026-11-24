# 01. Arquitectura técnica

## Alcance

SPA local React 19 + TypeScript estricto, Vite, Tailwind CSS 4. No hay backend, API, telemetría ni conexiones de seguridad. Las páginas se cargan bajo demanda. El PDF y las gráficas se empaquetan en chunks separados. HashRouter funciona en hosting estático sin configuración de rutas del servidor.

## Capas y contratos

| Capa | Responsabilidad | Archivos |
|---|---|---|
| Contenido | Metadatos, decisiones, efectos, evidencia, pistas y referencia | `src/scenarios/ransomware.json` |
| Tipos | Esquemas Zod y tipos derivados; snapshots e historial | `src/types/index.ts` |
| Validación | Estructura y referencias; etapas consecutivas y finales válidos | `scenarioValidator.ts` |
| Condiciones | Lista permitida de campos y operadores eq/ne/gte/lte | `conditionEngine.ts` |
| Transición | Copia de estado, límites, efectos, pérdidas, ramificación y trazabilidad | `simulationEngine.ts` |
| Evaluación | Fórmula y prioridad de desenlaces | `scoringEngine.ts` |
| Estado | Única sesión, errores y persistencia de cada intervención | `simulationStore.ts` |
| Servicios | Informe, reglas educativas y alternativas históricas | `src/services/` |
| Presentación | Componentes SOC y nueve páginas | `src/components/`, `src/pages/` |

```mermaid
sequenceDiagram
  participant U as Participante
  participant V as Vista
  participant S as Zustand
  participant E as Motor
  participant L as LocalStorage
  U->>V: Selección y justificación
  V->>U: Confirmación
  U->>S: opción + versión de decisión esperada
  S->>E: decide(escenario, sesión, opción)
  E->>E: validar disponibilidad, aplicar efectos y límites
  E-->>S: sesión nueva con before y after
  S->>L: serializar con schemaVersion
  S-->>V: renderizar datos y gráficos actualizados
```

## Modelo de estado

`Session` identifica escenario y versión, alias, estado actual y decisiones. Cada `Snapshot` contiene métricas, situación, contador, activos, afectados históricos, evidencia disponible/perdida, flags, respaldo, amenaza, contención, erradicación, recuperación y minutos narrativos. Cada decisión registra before/after, justificación, evento, fundamento, recomendación y alternativas habilitadas.

El conjunto `affected` es acumulativo: recuperar no borra daños históricos. `assets` expresa condición actual. `lost` es acumulativo y excluye evidencias de futuros desbloqueos. Los conjuntos se deduplican. El motor no emplea aleatoriedad ni reloj real; la hora del PDF sí representa su generación.

## Persistencia y seguridad

Se guarda en `cyber-crisis-rd:session:v1`. Antes de aceptar datos, Zod valida el sobre, limita alias e historial y verifica identidad de escenario. El motor reproduce cada decisión desde el inicio y compara canónicamente estados e historial. Así detecta corrupción accidental y modificaciones inconsistentes; no es un sistema antifraude frente a alguien que reescriba una ruta completa válida.

La UI captura errores de almacenamiento y mantiene la sesión en memoria. Las acciones exigen un contador esperado para rechazar dobles clics. Las condiciones se interpretan con `switch`, nunca con `eval`. React escapa registros y justificaciones; no se usa `dangerouslySetInnerHTML`. No se almacenan credenciales. La aplicación es monousuario y no sincroniza pestañas: se recomienda una sola pestaña de trabajo por origen.

## Extensión

Un nuevo escenario debe cumplir el mismo contrato de siete momentos y tres indicadores. Definir IDs únicos, inicial, situaciones y efectos; agregar evidencias, técnicas, fuentes y referencia; cargarlo en el punto de composición. Ejecutar validación y recorrido exhaustivo. Si cambia la fórmula académica, modificar deliberadamente la política de evaluación y su documentación. No introducir código ejecutable en JSON.

## Accesibilidad y presentación

Controles nativos, etiquetas de formulario, `aria-label` en navegación compacta, foco visible, salto al contenido sin alterar el hash de rutas, avisos `role=alert`, progreso con valores accesibles, tablas alternativas a gráficos y preferencia de movimiento reducido. Estados de activos expresados en texto y color. La revisión visual se documenta por separado; no se declara conformidad WCAG certificada.
