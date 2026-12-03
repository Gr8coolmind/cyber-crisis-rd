# 08. Matriz de trazabilidad de la rúbrica

Esta matriz vincula requisitos con implementación verificable. Los puntos son los máximos de la rúbrica proporcionada, no una autoasignación de nota.

| Criterio | Máximo | Implementación | Evidencia de revisión |
|---|---:|---|---|
| Investigación y fundamentación | 10 | NIST Rev. 3, CSF, MITRE; asociaciones justificadas; fuentes en UI y PDF | `02-documento-escenario.md`, `ThreatIntelligence.tsx`; lectura directa de CISA pendiente |
| Arquitectura y calidad | 15 | React/TS estricto, motor puro, JSON/Zod, store y servicios separados | `01-arquitectura-tecnica.md`, build TypeScript/Vite |
| Motor y estado | 25 | Siete momentos, bifurcación, efectos, condiciones, snapshots, determinismo y pérdida irreversible | `simulationEngine.ts`, `conditionEngine.ts`, `tests/engine.test.ts`, 711 rutas |
| SOC, evidencias y consecuencias | 20 | Indicadores, topología, cronología, curvas reales, doce evidencias y MITRE | `Dashboard.tsx`, componentes SOC, `ransomware.json`, prueba UI de aislamiento |
| Evaluación e informe PDF | 10 | Fórmula, prioridad crítica, fortalezas/riesgos, jsPDF/AutoTable paginado | `scoringEngine.ts`, `pdfGenerator.ts`, `report.test.ts`, PDF renderizado |
| Seguridad, pruebas y UX | 10 | Validación, almacenamiento versionado, prevención de duplicados, renderizado seguro, controles accesibles | `persistence.ts`, `store.test.ts`, revisión Chrome; no auditoría WCAG formal |
| Documentación y defensa | 10 | README, ocho documentos, Mermaid, instrucciones, uso de IA y guion | `docs/`, revisión/ensayo humano pendientes |
| **Total posible** | **100** | Implementación trazable | Calificación corresponde al evaluador |

## Requisitos transversales

| Requisito | Ubicación y comportamiento |
|---|---|
| Nombre del participante sin registro | `Home.tsx`, `utils/name.ts`; solo LocalStorage |
| Constancia de finalización | `CertificateCard.tsx`, `certificateData.ts`, `certificate.ts`, `tests/certificate.test.ts` |
| Laboratorio de phishing | `Phishing.tsx`, `phishing.ts`, `phishingEngine.ts`, `tests/phishing.test.ts` |
| Investigación y fuentes | `09-investigacion-fundamentacion.md` |
| Diez módulos | `App.tsx` y `Layout.tsx` |
| 0 a 100 y valores iniciales | `types/index.ts`, `clamp`, JSON |
| Historial de daño separado | `Snapshot.affected` frente a `Snapshot.assets` |
| Condiciones sin código arbitrario | Operadores eq/ne/gte/lte; sin eval |
| Referencias de activos/evidencias/situaciones | `scenarioValidator.ts` |
| No restauración exitosa con amenaza activa | Requisitos de opción y guardia del motor |
| PDF fiel a la ruta | `reportModel.ts` selecciona historial y evidencias de sesión |
| Tres rutas reproducibles | `verification/routes.json` y metodología |
| Estados de error y confirmación | store, ErrorBoundary, decisión y diálogo de reinicio |
| Sin backend o servicios pagos | Datos JSON, LocalStorage, exportación local |
| Asistente opcional | `assistantService.ts`, reglas sin revelar una opción óptima |
| After-Action Review opcional | `reviewService.ts`, copias del estado histórico |

## Límites declarados

La verificación automatizada no equivale a validación pedagógica. La interacción de escritorio comprobó inicio y una transición, no siete decisiones en todos los navegadores. La ruta completa se verifica con pruebas del motor. Quedan pendientes el ensayo de integrantes, revisión docente, lectura directa de CISA, auditoría de accesibilidad con lector de pantalla y pruebas físicas en móviles. No se presenta ninguna de estas actividades como realizada.
