# 08. Matriz de trazabilidad de la rúbrica

Esta matriz vincula requisitos con implementación verificable. Los puntos son los máximos de la rúbrica proporcionada, no una autoasignación de nota.

| Criterio | Máximo | Implementación | Evidencia de revisión |
|---|---:|---|---|
| Investigación y fundamentación | 10 | NIST Rev. 3, CSF, MITRE; asociaciones justificadas; fuentes en UI y PDF | `02-documento-escenario.md`, `ThreatIntelligence.tsx`; guía de CISA revisada por el Grupo 2 |
| Arquitectura y calidad | 15 | React/TS estricto, motor puro, JSON/Zod, store y servicios separados | `01-arquitectura-tecnica.md`, build TypeScript/Vite |
| Motor y estado | 25 | Siete momentos, bifurcación, efectos, condiciones, snapshots, determinismo y pérdida irreversible | `simulationEngine.ts`, `conditionEngine.ts`, `tests/engine.test.ts`, 711 rutas |
| SOC, evidencias y consecuencias | 20 | Indicadores, topología, cronología, curvas reales, doce evidencias y MITRE | `Dashboard.tsx`, componentes SOC, `ransomware.json`, prueba UI de aislamiento |
| Evaluación e informe PDF | 10 | Fórmula, prioridad crítica, fortalezas/riesgos, jsPDF/AutoTable paginado | `scoringEngine.ts`, `pdfGenerator.ts`, `report.test.ts`, PDF renderizado |
| Seguridad, pruebas y UX | 10 | Validación, almacenamiento versionado, prevención de duplicados, renderizado seguro, controles accesibles | `persistence.ts`, `store.test.ts`, revisión en Chrome, teléfonos y lector de pantalla |
| Documentación y defensa | 10 | README, nueve documentos, Mermaid, instrucciones, uso de IA y guion | `docs/`, revisados por el Grupo 2 |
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

La verificación automatizada no equivale a validación pedagógica: la calificación y la valoración de las ponderaciones corresponden al docente. Todas las rutas se verifican con pruebas del motor y una partida completa se jugó mediante la interfaz. El Grupo 2 revisó la guía de CISA, probó la aplicación en teléfonos y con lector de pantalla y ensayó la defensa (`04-informe-pruebas.md`). No se declara conformidad WCAG certificada ni auditoría de seguridad externa.
