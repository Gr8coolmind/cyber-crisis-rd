# 01. Arquitectura técnica

## Alcance

SPA local React 19 + TypeScript estricto, Vite 7, Tailwind CSS 4, Zustand, Zod, Recharts y jsPDF. Versión 1.2.0, publicada en GitHub Pages (<https://gr8coolmind.github.io/cyber-crisis-rd/>) mediante GitHub Actions. No hay backend, API, telemetría ni conexiones de seguridad. Las páginas se cargan bajo demanda. El PDF y las gráficas se empaquetan en chunks separados. HashRouter funciona en hosting estático sin configuración de rutas del servidor.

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
| Phishing | Diez correos ficticios, zonas, indicadores, respuestas y corrección pura | `src/scenarios/phishing.ts`, `src/engine/phishingEngine.ts` |
| Constancias | Datos y código de verificación sin dependencias; PDF bajo demanda | `certificateData.ts`, `certificate.ts` |
| Servicios | Informe, reglas educativas y alternativas históricas | `src/services/` |
| Presentación | Componentes SOC, diez páginas, vista previa de constancia | `src/components/`, `src/pages/` |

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

Controles nativos, etiquetas de formulario, `aria-label` en navegación compacta, foco visible, salto al contenido sin alterar el hash de rutas, avisos `role=alert`, progreso con valores accesibles, tablas alternativas a gráficos, zonas del correo operables con teclado (`role=button`, `aria-pressed`) y preferencia de movimiento reducido. Estados de activos expresados en texto y color. La revisión visual se documenta por separado; no se declara conformidad WCAG certificada.

## Laboratorio de phishing

Cada `Email` declara remitente, encabezados (`relay`, `returnPath`, resultados SPF/DKIM/DMARC), cuerpo en segmentos (texto plano o zona marcable), enlace con texto visible y destino real, adjunto, QR o hilo citado opcionales, veredicto, indicadores (`clues`, cada uno con zona y familia), tres respuestas posibles con una adecuada, lección y técnica MITRE.

`grade(email, respuesta)` es una función pura: 50 puntos por la clasificación, 30 repartidos entre indicadores encontrados, 20 por la respuesta adecuada y −10 por zona marcada sin indicador, limitado a 0–100. `radar()` agrupa los indicadores encontrados por familia para el resumen final. La página solo guarda el estado de la ronda en memoria: el laboratorio no persiste ni modifica la sesión del ransomware.

```mermaid
flowchart LR
  M[Marcar zonas] --> C[Clasificar]
  C --> R[Responder]
  R --> G[grade]
  G --> F[Retroalimentación]
  F -->|10 correos| S[Resumen, radar y constancia]
```

## Constancias

`certificateData.ts` construye los datos (nombre, escenario, resultado, puntuación, fecha, código) y no importa jsPDF, de modo que la vista previa se renderiza sin cargar la librería. `certificate.ts` dibuja el PDF A4 apaisado y se importa dinámicamente al pulsar «Descargar». El código `CCRD-XXXX-XXXX` es un FNV-1a de 32 bits en dos pasadas sobre escenario, versión, nombre y ruta: determinista y reproducible, no criptográfico.

## Personalización y movimiento

El nombre se guarda en `Session.alias` (máximo 60 caracteres, validado por Zod) y se usa en títulos, decisiones, barra superior, informe y constancia. `utils/name.ts` extrae el primer nombre.

Las animaciones usan solo `transform` y `opacity`: entrada de cada ruta, conteo de indicadores (`hooks/useCountUp.ts`, con `requestAnimationFrame`), barras con `scaleX`, aviso de cambio tras cada decisión, pulso de activos comprometidos, trazado de la gráfica y entrada de la constancia. La regla `prefers-reduced-motion: reduce` las desactiva todas y `useCountUp` devuelve el valor final sin animar.

## Integración continua y publicación

- `.github/workflows/ci.yml`: en ramas y PR ejecuta `npm ci`, `format:check`, pruebas y build.
- `.github/workflows/deploy.yml`: en cada push a `main` compila y publica en GitHub Pages. El repositorio es público y el sitio no requiere autenticación.
