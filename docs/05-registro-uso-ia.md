# 05. Registro de utilización de IA

Fecha de trabajo: 24 de noviembre de 2026. Herramienta: asistente de programación Codex. Solicitud: implementación del proyecto Cyber Crisis RD, según especificación proporcionada por el usuario. No se conocen los nombres de los integrantes y no se inventan.

## Contenido generado con asistencia

| Entregable | Intervención de IA | Revisión humana pendiente |
|---|---|---|
| Arquitectura y tipos | Separación de capas, esquemas y contratos | Comprensión y aprobación por Grupo 2 |
| Escenario | Narrativa, evidencias ficticias, grafo y ponderaciones | Coherencia técnica y pertinencia docente |
| Código | Motor, UI, persistencia, PDF, asistente, revisión | Revisión de código y ensayo independiente |
| Pruebas | Casos automatizados y búsqueda de rutas | Reproducir en equipos de integrantes |
| Documentación | README y ocho documentos Markdown | Ajustar a formato académico solicitado |

## Validaciones realmente realizadas

El agente ejecutó Vitest, TypeScript y Vite; se conservan resultados en `verification/`. Recorrió las rutas habilitadas con el motor real. Generó un PDF con jsPDF y lo renderizó mediante PyMuPDF para inspección. Abrió la aplicación en Chrome, inició una sesión y aplicó una decisión de aislamiento con justificación y confirmación, observando actualización de indicadores y topología.

El usuario indicó «listo, revisa» después de que se le solicitara instalar dependencias. Posteriormente el agente comprobó la existencia de `node_modules`, `package-lock.json` y el listado de paquetes instalado. Esto acredita disponibilidad de dependencias, no una revisión técnica completa por el grupo.

## Incidencias y correcciones

- Falta de acceso a escritura en la raíz del perfil: se utilizó una carpeta nueva en Documentos, sin borrar proyectos existentes.
- Descarga de dependencias bloqueada para el agente: el usuario completó la instalación y el agente la verificó.
- Carga de configuración por esbuild inspeccionaba una carpeta superior restringida: uso del cargador nativo de Vite con Node 24.
- Una prueba de persistencia falló por comparar orden de claves JSON: se implementó comparación canónica y la prueba pasó.
- La inspección del menú compacto reveló nombres accesibles ausentes: se añadieron etiquetas explícitas.
- Se ajustó paginación del PDF para evitar fragmentación innecesaria de secciones y párrafos.

## Fuentes y atribución

Se consultaron páginas oficiales de NIST y MITRE, enlazadas en el escenario y la documentación. CISA devolvió HTTP 403 durante el acceso automatizado; no se afirma haber leído su contenido. No se generaron citas textuales extensas, investigaciones ficticias, certificaciones ni nombres de integrantes.

## Pendiente de validación por integrantes

No hay evidencia en esta conversación de revisión o aprobación académica por miembros del Grupo 2. Cada integrante debe registrar su nombre real, fecha, archivos revisados, comando o recorrido ejecutado y resultado observado antes de presentar la entrega. Revisar especialmente las ponderaciones, la distinción sospecha/inferencia/confirmación, el manual y la lectura de CISA. Las tareas pendientes no deben marcarse como completadas sin realizarlas.

La IA apoyó la construcción; la responsabilidad de comprender y defender el proyecto corresponde al equipo. Los resultados de pruebas aquí registrados pertenecen a ejecuciones del agente, no se atribuyen a los estudiantes.
