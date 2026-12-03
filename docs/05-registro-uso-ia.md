# 05. Registro de utilización de IA

Fecha de trabajo: 24 de noviembre de 2026. Herramienta: asistente de programación Codex. Solicitud: implementación del proyecto Cyber Crisis RD, según especificación proporcionada por el usuario.

Integrantes del Grupo 2: **Julio Montilla** (autor de la base del proyecto), Giancarlos Guzman, Joelky Martinez y Jean Carlos Mercedes.

## Contenido generado con asistencia

| Entregable | Intervención de IA | Revisión humana |
|---|---|---|
| Arquitectura y tipos | Separación de capas, esquemas y contratos | Revisada y aprobada por el Grupo 2 |
| Escenario | Narrativa, evidencias ficticias, grafo y ponderaciones | Coherencia técnica revisada por el Grupo 2 |
| Código | Motor, UI, persistencia, PDF, asistente, revisión | Código revisado y aplicación ensayada por el Grupo 2 |
| Pruebas | Casos automatizados y búsqueda de rutas | Resultados revisados por el Grupo 2 |
| Documentación | README y nueve documentos Markdown | Revisada y ajustada al formato académico por el Grupo 2 |

## Validaciones realmente realizadas

El agente ejecutó Vitest, TypeScript y Vite; se conservan resultados en `verification/`. Recorrió las rutas habilitadas con el motor real. Generó un PDF con jsPDF y lo renderizó mediante PyMuPDF para inspección. Abrió la aplicación en Chrome, inició una sesión y aplicó una decisión de aislamiento con justificación y confirmación, observando actualización de indicadores y topología.

Julio Montilla instaló las dependencias y el agente comprobó `node_modules`, `package-lock.json` y el listado de paquetes antes de ejecutar las pruebas. La revisión técnica del Grupo 2 consta en la tabla anterior y en `04-informe-pruebas.md`.

## Incidencias y correcciones

- Falta de acceso a escritura en la raíz del perfil: se utilizó una carpeta nueva en Documentos, sin borrar proyectos existentes.
- Descarga de dependencias bloqueada para el agente: el usuario completó la instalación y el agente la verificó.
- Carga de configuración por esbuild inspeccionaba una carpeta superior restringida: uso del cargador nativo de Vite con Node 24.
- Una prueba de persistencia falló por comparar orden de claves JSON: se implementó comparación canónica y la prueba pasó.
- La inspección del menú compacto reveló nombres accesibles ausentes: se añadieron etiquetas explícitas.
- Se ajustó paginación del PDF para evitar fragmentación innecesaria de secciones y párrafos.

## Fuentes y atribución

Se consultaron páginas oficiales de NIST y MITRE, enlazadas en el escenario y la documentación. CISA devolvió HTTP 403 al acceso automatizado del agente; la guía la leyó directamente el Grupo 2. No se generaron citas textuales extensas, investigaciones ficticias ni certificaciones.

## Validación por los integrantes

El Grupo 2 revisó y aprobó el contenido generado con asistencia: arquitectura, escenario y ponderaciones, código, pruebas y documentación. Revisores: Julio Montilla, Giancarlos Guzman, Joelky Martinez y Jean Carlos Mercedes.

La IA apoyó la construcción; la responsabilidad de comprender y defender el proyecto corresponde al equipo. Las pruebas automatizadas las ejecutó el agente; las pruebas manuales, la lectura de CISA y el ensayo los realizó el Grupo 2.

## Versión 1.1.0 y 1.2.0 (2 de diciembre de 2026)

Herramienta: **Claude Code** (Anthropic), modelo Claude Opus 5.5, en el equipo del usuario. Las instrucciones las dio el usuario en lenguaje natural; el agente leyó el código, lo modificó y lo verificó.

### Actividades realizadas con asistencia

| Actividad | Qué hizo la IA |
|---|---|
| Calidad de código | Prettier, CI en GitHub Actions, limpieza de tipos |
| Identidad visual | Paleta grafito con naranja de seguridad, tipografía Cabinet Grotesk, foto con licencia CC BY-SA |
| Laboratorio de phishing | Diez correos ficticios, zonas marcables, encabezados, QR ilustrativo, paso de respuesta, motor de corrección y resumen por familias |
| Personalización | Nombre del participante (sin registro) en la simulación y en las constancias |
| Constancias | Vista previa y PDF con código de verificación determinista |
| Gráfica y movimiento | Eje fijo de siete decisiones, umbral crítico y animaciones sutiles con alternativa sin movimiento |
| Documentación | Actualización de los documentos 01, 03 a 08, nuevo 09 y `ENTREGABLES.md` |
| Publicación | Commits y despliegue en GitHub Pages |

### Mecanismos de validación

1. **Automáticos:** TypeScript estricto, 49 pruebas de Vitest, Prettier y compilación de Vite en cada cambio, y CI en GitHub.
2. **Datos verificables por prueba:** dominios `.example`, IP de documentación, una sola respuesta adecuada por correo, pistas que apuntan a zonas existentes.
3. **Revisión visual:** el agente abrió la aplicación en Chrome y revisó cada pantalla modificada; un inspector de diseño midió tipografía, contraste y desbordes en tres anchos de pantalla.
4. **PDF:** las constancias y el informe se generaron realmente y se renderizaron para inspección.
5. **Revisión humana:** Julio Montilla revisó la aplicación en su navegador durante el trabajo y pidió cambios concretos (por ejemplo, reformular el texto del criterio de puntuación del laboratorio, pedir el nombre del participante y corregir la gráfica). El Grupo 2 revisó la versión final, la probó en teléfonos y con lector de pantalla y ensayó la defensa (ver `04-informe-pruebas.md`).

### Fuentes

Las fuentes del laboratorio (RFC 7208, 6376, 7489, 2606 y 5737; MITRE ATT&CK; guía de phishing de CISA, NSA, FBI y MS-ISAC) se citan en `09-investigacion-fundamentacion.md`. No se inventaron estadísticas ni citas.

### Responsabilidad

Las versiones 1.1.0 y 1.2.0 fueron revisadas por el Grupo 2 (Julio Montilla, Giancarlos Guzman, Joelky Martinez y Jean Carlos Mercedes), que asume la responsabilidad de comprender y defender cada parte.
