<div align="center">

<img src=".github/assets/logo.svg" width="84" alt="Cyber Crisis RD" />

# Cyber Crisis RD

**Simulador interactivo de gestión y respuesta a incidentes de ciberseguridad**

*La próxima decisión cambia el incidente.*

[![Demo en vivo](https://img.shields.io/badge/demo-en%20vivo-ff4a1f?style=for-the-badge&logo=githubpages&logoColor=white)](https://gr8coolmind.github.io/cyber-crisis-rd/)
[![Deploy](https://img.shields.io/github/actions/workflow/status/Gr8coolmind/cyber-crisis-rd/deploy.yml?style=for-the-badge&label=deploy)](https://github.com/Gr8coolmind/cyber-crisis-rd/actions)

![React](https://img.shields.io/badge/React_19-20232a?style=flat-square&logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_7-646cff?style=flat-square&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_4-0f172a?style=flat-square&logo=tailwindcss&logoColor=38bdf8)
![Zustand](https://img.shields.io/badge/Zustand-443e38?style=flat-square)
![Zod](https://img.shields.io/badge/Zod-3e67b1?style=flat-square&logo=zod&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-49%20tests-6e9f18?style=flat-square&logo=vitest&logoColor=white)
![MITRE ATT&CK](https://img.shields.io/badge/MITRE-ATT%26CK-c0392b?style=flat-square)
![NIST](https://img.shields.io/badge/NIST-SP%20800--61r3-1f2937?style=flat-square)

<br/>

<img src=".github/assets/home.jpg" alt="Pantalla de inicio de Cyber Crisis RD" width="100%" />

</div>

---

## 🛡️ ¿Qué es?

Asumes el rol de **analista SOC** durante un ataque de **ransomware ficticio** en *Corporación Quisqueya Digital, S.R.L.* (Santiago de los Caballeros, RD). Son **7 decisiones** en tiempo narrativo: cada intervención modifica la propagación, el impacto operativo, la preservación de evidencia y el estado de los activos, hasta llegar a uno de **3 desenlaces**.

Antes del incidente, el **laboratorio de phishing** pone en tus manos la bandeja de Finanzas: diez correos ficticios (siete maliciosos y tres legítimos) para inspeccionar remitentes, enlaces, códigos QR, adjuntos y encabezados SPF/DKIM/DMARC, clasificarlos y decidir qué hacer. La simulación te pide tu nombre (no es un registro) y, al terminar cada escenario, genera una **constancia de finalización** en PDF.

> 100 % simulado: no se ejecuta malware, no se usan credenciales y no hay backend. Todo corre en tu navegador.

Proyecto académico · **PUCMM · Ciberinteligencia · Grupo 2** · v1.2.0

<table>
<tr>
<td width="33%" align="center">🔎<br/><b>Investiga con criterio</b><br/><sub>Correlaciona registros, interpreta indicadores y separa hechos de hipótesis.</sub></td>
<td width="33%" align="center">🕸️<br/><b>Gestiona consecuencias</b><br/><sub>Equilibra exposición, continuidad operativa y preservación forense.</sub></td>
<td width="33%" align="center">📋<br/><b>Defiende tus decisiones</b><br/><sub>Justifica cada intervención y revísala en el After-Action Review.</sub></td>
</tr>
</table>

## 📸 Capturas

| Mesa de respuesta | Laboratorio de phishing |
|:---:|:---:|
| <img src=".github/assets/simulacion.jpg" alt="Mesa de respuesta con los tres indicadores y la decisión actual" /> | <img src=".github/assets/phishing.jpg" alt="Correo de factura con pistas encontradas en verde y omitidas en rojo" /> |

## ✨ En números

| 7 | 12 | 3 | 711 | 10 | 49 |
|:---:|:---:|:---:|:---:|:---:|:---:|
| decisiones | evidencias ficticias | desenlaces | rutas verificadas | correos de phishing | tests automatizados |

## 🚀 Puesta en marcha

- Node.js **24 LTS** (se verificó 24.20.0) y npm.
- Navegador moderno con JavaScript. LocalStorage habilitado para conservar sesiones.
- Internet solo para instalar dependencias y abrir referencias externas. El uso del simulador no consume servicios externos.

```bash
git clone https://github.com/Gr8coolmind/cyber-crisis-rd.git
cd cyber-crisis-rd
npm ci
npm run dev        # http://127.0.0.1:5173
```

| Comando | Qué hace |
|---|---|
| `npm test` | 49 pruebas (motor, rutas, persistencia, store, evaluación, PDF, phishing, constancias y orden de opciones) |
| `npm run build` | Verificación de tipos y compilación de producción en `dist/` |
| `npm run preview` | Sirve la compilación en `http://127.0.0.1:4173` |
| `npm run format` | Formatea el código con Prettier |

En Windows con PowerShell restringido, usar `npm.cmd` en lugar de `npm`.

### 🎤 Modo presentación

Para exponer con proyector, pulsa **P** (o el botón de pizarra en la barra superior): toda la interfaz se amplía un 20 % y la preferencia se recuerda en el navegador. Vuelve a pulsar **P** para salir.

## 🧩 Funciones

- Diez módulos navegables; diseño oscuro y adaptable, menú compacto, ayudas de teclado, estados explícitos y modo presentación.
- Motor puro separado del JSON, operadores declarativos, bloqueo de alternativas y reproducción determinista.
- Doce evidencias ficticias; pérdida irreversible de artefactos, registros y asociaciones MITRE diferenciadas por confianza.
- Dashboard, topología, historial y gráficos derivados de la sesión.
- Persistencia versionada, validación Zod y reproducción completa antes de aceptar una sesión guardada.
- Evaluación con prioridad de condiciones críticas, fortalezas, riesgos y recomendaciones por ruta.
- PDF local con portada, tablas paginadas, decisiones, evidencias y referencias.
- Asistente educativo de reglas, sin IA generativa.
- Laboratorio de phishing en cuatro pasos (marcar, inspeccionar, clasificar y responder): destino real de cada enlace, encabezados `Return-Path`, `Received` y SPF/DKIM/DMARC, QR ilustrativo, hilo de proveedor comprometido, retroalimentación por indicador y por respuesta, técnica MITRE (T1566.001, T1566.002, T1656, T1586.002) y resumen por familias de indicadores. Motor de corrección puro en `src/engine/phishingEngine.ts`.
- Nombre del participante para personalizar la simulación, guardado solo en el navegador.
- Gráfica de evolución con eje fijo de siete decisiones y umbral crítico; animaciones sutiles que se desactivan con «reducir movimiento».
- Constancia de finalización en PDF para cada escenario, con un código de verificación determinista: la misma ruta produce siempre el mismo código. Es una constancia educativa, no una certificación.
- After-Action Review con alternativas desde snapshots y estrategia de referencia.

## 🎨 Diseño

Grafito con un solo color de alarma, naranja de seguridad, reservado para la acción principal y lo que exige atención. Tipografía Cabinet Grotesk (Fontshare, licencia ITF Free Font) y JetBrains Mono para registros, ambas autoalojadas: la aplicación no pide nada a terceros. Sin degradados, sin etiquetas en mayúsculas espaciadas y con superficies separadas por tono en lugar de bordes.

Foto de Santiago: [«Santiago de los Caballeros - Monumento a los Héroes de la Restauración 0462»](https://commons.wikimedia.org/w/index.php?curid=88744314), por Phyrexian, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), vía Wikimedia Commons.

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

`tests/` contiene validación, motor, rutas, límites, persistencia, store, evaluación, alternativas históricas y generación real de PDF. La búsqueda exhaustiva recorre **711 rutas habilitadas**. Los resultados reproducibles se escriben en `docs/verification/routes.json` y los PDF de ejemplo (informe y dos constancias) en `output/pdf/`.

```bash
npm test -- --reporter=json --outputFile=docs/verification/vitest.json
```

El PDF de ejemplo corresponde a la ruta automatizada de referencia, no a una participación humana. Ver [informe de pruebas](docs/04-informe-pruebas.md) para evidencias y límites de verificación.

## 🌐 Despliegue

Publicar el contenido de `dist/` en un servidor estático después de `npm ci` y `npm run build`. `HashRouter` permite recargar rutas sin reglas de reescritura. `base: './'` admite subdirectorios. No publicar `node_modules/`, sesiones ni archivos personales. Este repositorio se publica automáticamente en GitHub Pages con cada push a `main` (ver `.github/workflows/deploy.yml`).

Para cabeceras del servidor: recomendar `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer` y una CSP probada para recursos locales. Los gráficos usan estilos en línea; no imponer una CSP que los rompa sin verificar. La aplicación no realiza peticiones de datos a terceros. Las referencias solo se abren mediante enlaces explícitos.

## 📚 Documentación

Índice de los nueve entregables del curso: **[ENTREGABLES.md](ENTREGABLES.md)**.

1. [Arquitectura técnica](docs/01-arquitectura-tecnica.md)
2. [Escenario](docs/02-documento-escenario.md)
3. [Manual de usuario](docs/03-manual-usuario.md)
4. [Pruebas ejecutadas](docs/04-informe-pruebas.md)
5. [Registro de uso de IA](docs/05-registro-uso-ia.md)
6. [Metodología de puntuación](docs/06-metodologia-puntuacion.md)
7. [Defensa grupal](docs/07-guia-defensa-grupal.md)
8. [Matriz de rúbrica](docs/08-matriz-cumplimiento-rubrica.md)
9. [Investigación y fundamentación](docs/09-investigacion-fundamentacion.md)

Las ponderaciones son educativas, no métricas oficiales de NIST. La constancia acredita participación en un entorno simulado; no es una certificación.
