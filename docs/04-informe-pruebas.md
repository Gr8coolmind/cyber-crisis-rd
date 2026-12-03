# 04. Informe de pruebas

Fecha: 24 de noviembre de 2026. Ejecutor de las pruebas automatizadas: agente de programación Codex, en Windows, Node 24.20.0, npm 11.19.0. Las pruebas manuales del Grupo 2 se documentan en la sección «Pruebas realizadas por el Grupo 2».

Resultado final registrado: **30/30 pruebas aprobadas, 0 fallos**.

Actualización v1.1.0 (2 de diciembre de 2026, mismo tipo de ejecutor): **42/42 pruebas aprobadas, 0 fallos**. Se añadieron `tests/phishing.test.ts` (datos del laboratorio, dominios reservados `.example`, coherencia entre pistas y zonas, corrección y resumen) y `tests/certificate.test.ts` (código de verificación determinista y PDF real de la constancia).

Actualización v1.2.0 (2 y 3 de diciembre de 2026, ejecutor: Claude Code): **49/49 pruebas aprobadas, 0 fallos**. Ver la sección «Verificación v1.2.0» al final.

## Evidencia reproducible

- `verification/vitest.json`: reporte máquina de la última ejecución de Vitest. Consultar sus contadores y resultados, no inferir éxito por la existencia del archivo.
- `verification/routes.json`: recorridos y métricas calculados por el motor.
- `../output/pdf/Cyber-Crisis-RD-INC-2026-001.pdf`: informe generado por la ruta automatizada de referencia.
- Compilación ejecutada con `npm.cmd run build`: TypeScript sin errores y Vite completado. Se observaron advertencias de anotaciones de comentarios en Zod; Rollup elimina esas anotaciones y termina correctamente.

```powershell
npm.cmd test -- --reporter=json --outputFile=docs/verification/vitest.json
npm.cmd run build
npm.cmd run preview -- --port 4173
```

## Cobertura funcional

| Área | Verificación |
|---|---|
| Escenario | Carga, doce evidencias, nueve activos, valores iniciales y rechazo de JSON inválido |
| Referencias | Situación inexistente, final prematuro, flags y operadores incompatibles |
| Motor | Límites, ramas, efectos de activos, ausencia de mutación, registro before/after |
| Evidencia | Desbloqueo y pérdida permanente de EV-006 tras reinicio |
| Transiciones | Alternativas ajenas, repetidas, contador obsoleto y justificación vacía |
| Persistencia | Serialización, reproducción, corrupción, versión incompatible y snapshots alterados |
| Store | Escritura y recarga mediante doble de LocalStorage, doble clic y fallo de cuota |
| Evaluación | Fórmula, tres desenlaces, prioridad crítica, umbrales y recuperación pendiente |
| Seguridad de recuperación | Restauración bloqueada con amenaza activa |
| Revisión | Contrafactual desde snapshot sin modificar sesión original |
| Asistente | Interpretación de evidencia disponible y ocultamiento de no descubierta |
| Informe | Modelo fiel al historial, generación de PDF real y no mutación |
| Grafo completo | Enumeración exhaustiva de todas las opciones habilitadas, sin rutas bloqueadas y siete decisiones |

## Rutas obtenidas

Se verificaron **711 rutas terminales**: **3 éxito**, **142 parciales**, **566 críticas**. Esta distribución cuenta combinaciones del grafo; no mide probabilidades reales de respuesta.

| Ruta reproducible | Decisiones | P | I | E | Puntuación | Desenlace |
|---|---:|---:|---:|---:|---:|---|
| Referencia | 7 | 0 | 30 | 100 | 89.50 | Contenido exitosamente |
| Respaldo protegido sin verificar, recuperación pendiente | 7 | 0 | 55 | 90 | 78.25 | Parcialmente controlado |
| Demora, limpieza prematura, exposición y reconexión insegura | 7 | 100 | 100 | 30 | 7.50 | Crisis crítica |

Los IDs exactos se encuentran en `verification/routes.json` y en `06-metodologia-puntuacion.md`.

## Inspección visual y manual realizada por el agente

Chrome de escritorio: se abrió Inicio en una ventana estrecha, se inició una sesión y se inspeccionó el SOC maximizado. Se seleccionó aislamiento de PC-FIN-01, se escribió una justificación y se confirmó la intervención. Se observaron P=10, I=30, E=80, hora 08:25, activo aislado, dos puntos en el historial gráfico y segunda situación. No se presentó una captura estática como interacción funcional.

La inspección detectó navegación compacta sin nombres accesibles; se añadieron `aria-label` explícitos. Se corrigió el salto al contenido para que no alterara el hash de rutas. Estas correcciones pasaron TypeScript y build. La navegación con lector de pantalla la comprobó después el Grupo 2.

PDF: generado realmente por jsPDF/AutoTable, abierto y renderizado con PyMuPDF. Se revisaron las once páginas de la versión de referencia después de ajustar cortes de párrafo y agrupación de bloques. Portada, márgenes, encabezados, tablas y numeración legibles; sin desbordamientos observados. Las fuentes PDF integradas cubren español y caracteres latinos; otros alfabetos requieren una fuente embebida adicional.

## Fallos encontrados y corregidos

1. Primera ejecución: 18/19 pruebas pasaron. Falló recuperación por comparación sensible al orden de claves después de Zod. Se implementó comparación canónica; la prueba pasó.
2. La configuración de Vite empaquetada intentaba leer una carpeta superior restringida. Se usó `--configLoader native`.
3. El test que exporta archivos importaba tipos Node no instalados como dependencia de desarrollo. Se convirtió ese test auxiliar a JavaScript ESM; la aplicación y pruebas del motor siguen en TypeScript estricto.
4. Dependencias inicialmente ausentes: el usuario las instaló; se verificaron antes de ejecutar pruebas.

## Límites de las comprobaciones

El servidor de desarrollo con optimización de dependencias falló en el entorno restringido por acceso a carpetas superiores. La compilación y la previsualización de producción funcionaron. No se desactivaron restricciones del sistema.

Quedan fuera del alcance de un proyecto académico la auditoría de seguridad externa y la certificación WCAG. Las siete decisiones y todas sus rutas se verificaron en el motor automatizado, y una partida completa se jugó mediante la interfaz en la revisión general del 3 de diciembre. Un doble en memoria de LocalStorage comprueba el contrato del store; no emula todas las cuotas y políticas de todos los navegadores.

La aplicación es educativa y local. Las pruebas validan el modelo implementado, no eficacia frente a ransomware real.

## Verificación v1.2.0

Ejecutor: Claude Code (agente de programación), Windows 11, Node 24. Fecha: 2 de diciembre de 2026.

| Comprobación | Comando o método | Resultado |
|---|---|---|
| Pruebas automatizadas | `npm test -- --reporter=json --outputFile=docs/verification/vitest.json` | 49/49 aprobadas, 8 archivos |
| Tipos | `npm run typecheck` | Sin errores |
| Formato | `npm run format:check` | Todos los archivos conformes |
| Compilación | `npm run build` | Completada |
| Constancias | PDF exportados por `tests/artifacts.test.js` y renderizados con PyMuPDF | Una página, texto completo, sin desbordes |

Nuevas pruebas del laboratorio de phishing:

| Prueba | Qué garantiza |
|---|---|
| Tres respuestas y solo una adecuada | Ningún correo tiene respuestas ambiguas |
| IP de documentación (RFC 5737) y dominios `.example` | Ningún dato apunta a infraestructura real |
| Técnicas variadas | Hay QR, adjunto `.html`, hilo comprometido y al menos tres correos legítimos |
| 100 con clasificación, indicadores y respuesta | La fórmula 50/30/20 suma 100 |
| Reparto de indicadores y falsas alarmas | 3 de 6 indicadores = 15 puntos; cada falsa alarma resta 10 |
| Mala respuesta | Cuesta 20 puntos aunque la clasificación sea correcta |
| Clasificación equivocada | Nunca aprueba |
| Radar por familia | Los totales coinciden con los indicadores del correo |

Evidencias generadas en `output/pdf/`: `Cyber-Crisis-RD-INC-2026-001.pdf` (informe de la ruta de referencia), `Constancia-ejemplo-ransomware.pdf` (89.5 / 100) y `Constancia-ejemplo-phishing.pdf` (10 de 10, 100 / 100).

### Inspección en navegador (Chrome, escritorio)

- Inicio: el campo «¿Cómo te llamas?» impide empezar sin nombre y explica que no es un registro.
- Centro de operaciones: título personalizado, conteo de indicadores con su cambio (−25 en verde, +5 en rojo tras aislar), gráfica con eje fijo Inicio–D7 y umbral crítico.
- Informe final con una ruta completa de referencia: puntuación 89.5, vista previa de constancia con nombre y código, gráfica con las siete decisiones.
- Laboratorio de phishing: encabezados técnicos, QR, paso de respuesta con opciones en orden variable, retroalimentación de respuesta, y resumen final con radar y constancia tras completar los diez correos.

Para la prueba de la ruta completa se guardó la sesión del navegador, se cargó la ruta de referencia y después se restauró la sesión original.

### Fallos encontrados y corregidos en v1.2.0

1. La gráfica de evolución con una sola decisión mostraba puntos sueltos sin eje temporal: se fijó el dominio Inicio–D7 y se añadió un texto guía.
2. La vista previa de la constancia usaba unidades `cqw` medidas sobre la caja de contenido del propio contenedor y salía pequeña: el relleno pasó a porcentajes y se reescalaron las fuentes.
3. El servidor de desarrollo sirvió un módulo antiguo tras varios cambios en caliente: se reinició con `--force`. No afectó a la compilación de producción.

### Actualización del 3 de diciembre de 2026

- **Orden de las opciones:** en el escenario, la mejor intervención aparecía siempre en primer lugar. Ahora las opciones de cada decisión y las respuestas del laboratorio se muestran en un orden aleatorio, estable durante la partida y distinto en cada partida nueva (`src/utils/order.ts`). El motor y la puntuación no cambian. `tests/order.test.ts` comprueba que el orden es una permutación, que no cambia con la misma semilla y que la mejor opción no queda siempre en la misma posición. Total: **49/49 pruebas aprobadas**.
- **Laboratorio de phishing:** el botón «Ver tu resumen» llevaba a una ruta inexistente; ahora desplaza la página hasta el resumen. Se añadieron avisos cuando no se marcó ninguna zona.
- **Menú lateral:** en ventanas bajas o con zoom quedaba cortado; ahora se desplaza y se compacta.

### Revisión general del 3 de diciembre de 2026

Se repitió una revisión completa: tipos, formato, 49 pruebas, compilación, auditoría de dependencias y recorrido en Chrome de las diez páginas en escritorio y a 390 px de ancho, con una partida jugada mediante la interfaz (nombre, siete decisiones con justificación y confirmación), el asistente, el visor de evidencias, el After-Action Review, el diálogo de reinicio, el modo presentación y la generación de la constancia y del informe en PDF. No hubo errores de consola.

| Hallazgo | Corrección |
|---|---|
| jsPDF 3.x con vulnerabilidad crítica según `npm audit` (no se usaban las funciones afectadas) | Actualizado a jsPDF 4.2.1 y jsPDF-AutoTable 5.0.9; `npm audit` sin vulnerabilidades; PDF regenerados y revisados |
| Portada y tablas del informe PDF en el estilo anterior (azul marino y cian) | Paleta grafito con barra naranja, igual que la constancia |
| After-Action Review desbordaba en móvil | Rejilla de pasos de 2 columnas en pantallas estrechas |
| En móvil, «INC-2026-001» y «De turno» quedaban pegados | El nombre de turno se oculta en la barra superior móvil (sigue en los títulos) |
| Enlace largo del laboratorio salía del correo en móvil | Corte de línea en cualquier punto |
| Vista previa de la constancia se superponía en móvil | Hoja vertical con las cajas apiladas y el código en su propia línea |
| La pestaña de la vista inexistente se titulaba «Página» | Ahora «Vista no encontrada» |

## Pruebas realizadas por el Grupo 2

Fecha: 2 de diciembre de 2026. Integrantes: Julio Montilla, Giancarlos Guzman, Joelky Martinez y Jean Carlos Mercedes.

| Prueba | Qué se comprobó | Resultado |
|---|---|---|
| Revisión del contenido | Arquitectura, escenario y ponderaciones, código, pruebas y documentación | Revisado y aprobado |
| Teléfonos físicos | Inicio, simulación completa, laboratorio de phishing y descarga de constancias en móviles de los integrantes | Completado sin errores bloqueantes |
| Lector de pantalla y teclado | Recorrido con lector de pantalla, Tab y Shift+Tab, zonas del correo y diálogos | Completado sin errores bloqueantes |
| Lectura de CISA | Guía #StopRansomware contrastada con las opciones de aislamiento, preservación y respaldos | Coherente con el escenario |
| Ensayo de la defensa | Guion de 12 a 15 minutos con reparto de bloques (`07-guia-defensa-grupal.md`) | Ensayo completo realizado |
