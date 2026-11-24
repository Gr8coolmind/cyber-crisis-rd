<div align="center">

<img src=".github/assets/logo.svg" width="84" alt="Cyber Crisis RD" />

# Cyber Crisis RD

**Simulador interactivo de gestión y respuesta a incidentes de ciberseguridad**

*La próxima decisión cambia el incidente.*

[![Demo en vivo](https://img.shields.io/badge/demo-en%20vivo-38bdf8?style=for-the-badge&logo=githubpages&logoColor=white)](https://gr8coolmind.github.io/cyber-crisis-rd/)
[![Deploy](https://img.shields.io/github/actions/workflow/status/Gr8coolmind/cyber-crisis-rd/deploy.yml?style=for-the-badge&label=deploy)](https://github.com/Gr8coolmind/cyber-crisis-rd/actions)

![React](https://img.shields.io/badge/React_19-20232a?style=flat-square&logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_7-646cff?style=flat-square&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_4-0f172a?style=flat-square&logo=tailwindcss&logoColor=38bdf8)
![Zustand](https://img.shields.io/badge/Zustand-443e38?style=flat-square)
![Zod](https://img.shields.io/badge/Zod-3e67b1?style=flat-square&logo=zod&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-30%20tests-6e9f18?style=flat-square&logo=vitest&logoColor=white)
![MITRE ATT&CK](https://img.shields.io/badge/MITRE-ATT%26CK-c0392b?style=flat-square)
![NIST](https://img.shields.io/badge/NIST-SP%20800--61r3-1f2937?style=flat-square)

<br/>

<img src=".github/assets/home.png" alt="Pantalla de inicio de Cyber Crisis RD" width="100%" />

</div>

---

## 🛡️ ¿Qué es?

Asumes el rol de **analista SOC** durante un ataque de **ransomware ficticio** en *Corporación Quisqueya Digital, S.R.L.* (Santiago de los Caballeros, RD). Son **7 decisiones** en tiempo narrativo: cada intervención modifica la propagación, el impacto operativo, la preservación de evidencia y el estado de los activos, hasta llegar a uno de **3 desenlaces**.

> 100 % simulado: no se ejecuta malware, no se usan credenciales y no hay backend. Todo corre en tu navegador.

Proyecto académico · **PUCMM · Ciberinteligencia · Grupo 2** · v1.0.0

<table>
<tr>
<td width="33%" align="center">🔎<br/><b>Investiga con criterio</b><br/><sub>Correlaciona registros, interpreta indicadores y separa hechos de hipótesis.</sub></td>
<td width="33%" align="center">🕸️<br/><b>Gestiona consecuencias</b><br/><sub>Equilibra exposición, continuidad operativa y preservación forense.</sub></td>
<td width="33%" align="center">📋<br/><b>Defiende tus decisiones</b><br/><sub>Justifica cada intervención y revísala en el After-Action Review.</sub></td>
</tr>
</table>

## 📸 Capturas

| Centro de operaciones | Mesa de respuesta |
|:---:|:---:|
| <img src=".github/assets/soc.png" alt="Centro de operaciones" /> | <img src=".github/assets/simulacion.png" alt="Simulación" /> |
| **Visor de evidencias** | **Inteligencia y MITRE ATT&CK** |
| <img src=".github/assets/evidencias.png" alt="Evidencias" /> | <img src=".github/assets/inteligencia.png" alt="Inteligencia" /> |

## ✨ En números

| 7 | 12 | 3 | 711 | 30 |
|:---:|:---:|:---:|:---:|:---:|
| decisiones | evidencias ficticias | desenlaces | rutas verificadas | tests automatizados |

## 🚀 Puesta en marcha

- Node.js **24 LTS** (se verificó 24.20.0) y npm.
- Navegador moderno con JavaScript. LocalStorage habilitado para conservar sesiones.
- Internet solo para instalar dependencias y abrir referencias externas. El uso del simulador no consume servicios externos.

```powershell
cd C:\Users\mrjjm\Documents\cyber-crisis-rd
npm.cmd ci
npm.cmd run dev
```

Abrir la dirección que indique Vite, normalmente `http://127.0.0.1:5173`. En Linux/macOS se puede usar `npm` en lugar de `npm.cmd`.

```powershell
npm.cmd test
npm.cmd run build
npm.cmd run preview -- --port 4173
```

La previsualización de producción estará en `http://127.0.0.1:4173`. `--configLoader native` evita que el empaquetador de configuración inspeccione carpetas superiores restringidas. Requiere Node compatible con TypeScript nativo. En esta sesión restringida, el optimizador de dependencias del servidor de desarrollo no pudo enumerar una carpeta superior; la compilación y la previsualización de producción sí funcionaron. Si sucede lo mismo, usar `build` y `preview`; no desactivar protecciones del sistema.

## 🧩 Funciones

- Nueve módulos navegables; diseño oscuro y adaptable, menú compacto, ayudas de teclado y estados explícitos.
- Motor puro separado del JSON, operadores declarativos, bloqueo de alternativas y reproducción determinista.
- Doce evidencias ficticias; pérdida irreversible de artefactos, registros y asociaciones MITRE diferenciadas por confianza.
- Dashboard, topología, historial y gráficos derivados de la sesión.
- Persistencia versionada, validación Zod y reproducción completa antes de aceptar una sesión guardada.
- Evaluación con prioridad de condiciones críticas, fortalezas, riesgos y recomendaciones por ruta.
- PDF local con portada, tablas paginadas, decisiones, evidencias y referencias.
- Asistente educativo de reglas, sin IA generativa.
- After-Action Review con alternativas desde snapshots y estrategia de referencia.

## 🏗️ Arquitectura

```mermaid
flowchart LR
  JSON[Escenario JSON] --> Z[Zod y referencias]
  Z --> E[Motor puro]
  UI[React y Router] --> S[Zustand]
  S --> E
  E --> S
  S <--> L[LocalStorage versionado]
  S --> C[Recharts y topología]
  S --> R[Evaluación y revisión]
  R --> P[jsPDF y AutoTable]
```

`src/engine/` no importa React, Zustand ni APIs del navegador. `src/scenarios/ransomware.json` es la fuente del escenario. `scripts/build-scenario.mjs` permite regenerar ese JSON inicial; no ejecutarlo sobre ediciones manuales sin revisar diferencias. Para otro escenario compatible se cambia la carga en `src/scenarios/index.ts`, no el motor. La política de evaluación actual está especializada en los tres indicadores y siete momentos definidos por este proyecto.

## 🧪 Pruebas

`tests/` contiene validación, motor, rutas, límites, persistencia, store, evaluación, alternativas históricas y generación real de PDF. La búsqueda exhaustiva recorre **711 rutas habilitadas**. Los resultados reproducibles se escriben en `docs/verification/routes.json` y el ejemplo PDF en `output/pdf/`.

```powershell
npm.cmd test -- --reporter=json --outputFile=docs/verification/vitest.json
```

El PDF de ejemplo corresponde a la ruta automatizada de referencia, no a una participación humana. Ver [informe de pruebas](docs/04-informe-pruebas.md) para evidencias y límites de verificación.

## 🌐 Despliegue

Publicar el contenido de `dist/` en un servidor estático después de `npm ci` y `npm run build`. `HashRouter` permite recargar rutas sin reglas de reescritura. `base: './'` admite subdirectorios. No publicar `node_modules/`, sesiones ni archivos personales. Este repositorio se publica automáticamente en GitHub Pages con cada push a `main` (ver `.github/workflows/deploy.yml`).

Para cabeceras del servidor: recomendar `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer` y una CSP probada para recursos locales. Los gráficos usan estilos en línea; no imponer una CSP que los rompa sin verificar. La aplicación no realiza peticiones de datos a terceros. Las referencias solo se abren mediante enlaces explícitos.

## 📚 Documentación

1. [Arquitectura técnica](docs/01-arquitectura-tecnica.md)
2. [Escenario](docs/02-documento-escenario.md)
3. [Manual de usuario](docs/03-manual-usuario.md)
4. [Pruebas ejecutadas](docs/04-informe-pruebas.md)
5. [Registro de uso de IA](docs/05-registro-uso-ia.md)
6. [Metodología de puntuación](docs/06-metodologia-puntuacion.md)
7. [Defensa grupal](docs/07-guia-defensa-grupal.md)
8. [Matriz de rúbrica](docs/08-matriz-cumplimiento-rubrica.md)

Las ponderaciones son educativas, no métricas oficiales de NIST. No se atribuyen certificaciones ni validaciones académicas a los integrantes.
