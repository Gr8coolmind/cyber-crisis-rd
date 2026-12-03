# Entregables · Cyber Crisis RD

PUCMM · Ciberinteligencia · Grupo 2 · versión 1.2.0

Correspondencia entre los entregables solicitados y su ubicación en este repositorio.

| # | Entregable | Dónde está |
|---:|---|---|
| 1 | **Aplicación web funcional** | Versión publicada y pública, sin registro: <https://gr8coolmind.github.io/cyber-crisis-rd/>. Ejecución local en el [manual de usuario](docs/03-manual-usuario.md#acceso). |
| 2 | **Código fuente completo** | Este repositorio: <https://github.com/Gr8coolmind/cyber-crisis-rd>. Descarga en ZIP: <https://github.com/Gr8coolmind/cyber-crisis-rd/archive/refs/heads/main.zip>. Incluye `src/`, `tests/`, `public/`, `scripts/`, configuración (`package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig*.json`) y flujos de CI y despliegue en `.github/workflows/`. |
| 3 | **Documentación técnica** | [01 · Arquitectura técnica](docs/01-arquitectura-tecnica.md): tecnologías, capas, modelo de estado, persistencia, laboratorio de phishing, constancias, accesibilidad, CI y publicación. |
| 4 | **Investigación y fundamentación** | [09 · Investigación y fundamentación](docs/09-investigacion-fundamentacion.md): NIST SP 800-61 Rev. 3, CSF 2.0, CISA, MITRE ATT&CK, RFC de SPF/DKIM/DMARC y criterios de seguridad. Complementos: [02 · Escenario](docs/02-documento-escenario.md) y [06 · Metodología de puntuación](docs/06-metodologia-puntuacion.md). |
| 5 | **Manual de usuario** | [03 · Manual de usuario](docs/03-manual-usuario.md). |
| 6 | **Informe y evidencias de pruebas** | [04 · Informe de pruebas](docs/04-informe-pruebas.md). Evidencias: [`docs/verification/vitest.json`](docs/verification/vitest.json) (47/47), [`docs/verification/routes.json`](docs/verification/routes.json) (711 rutas) y los PDF de [`output/pdf/`](output/pdf/). |
| 7 | **Registro de uso de IA** | [05 · Registro de utilización de IA](docs/05-registro-uso-ia.md): herramientas, actividades y mecanismos de validación. |
| 8 | **Presentación final** | Diapositivas de 17 láminas con notas del orador por bloque (problema, demostración del incidente, rigor, laboratorio de phishing y constancia, construcción, validación, límites y cierre), exportables a PDF o PowerPoint y entregadas en la plataforma del curso. Guion de 12 a 15 minutos y preguntas previsibles en [07 · Guía de defensa grupal](docs/07-guia-defensa-grupal.md). Durante la demostración en vivo, la aplicación tiene modo presentación (tecla **P**). |
| 9 | **Entregables específicos** | [08 · Matriz de la rúbrica](docs/08-matriz-cumplimiento-rubrica.md), [02 · Documento del escenario](docs/02-documento-escenario.md), [06 · Metodología de puntuación](docs/06-metodologia-puntuacion.md), informe PDF de ejemplo y constancias de ejemplo en [`output/pdf/`](output/pdf/). |

## Cómo verificar en cinco minutos

```bash
git clone https://github.com/Gr8coolmind/cyber-crisis-rd.git
cd cyber-crisis-rd
npm ci
npm test          # 47 pruebas
npm run build     # tipos y compilación
npm run preview   # http://127.0.0.1:4173
```

Todo el contenido es ficticio y educativo: dominios `.example`, IP de documentación y una empresa inventada. No se ejecuta malware ni se contacta infraestructura real.
