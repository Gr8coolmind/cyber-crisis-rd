# 09. Investigación y fundamentación

Este documento reúne las fuentes que sustentan el proyecto, los criterios de seguridad aplicados al diseñarlo y lo que **no** se afirma. Complementa a `02-documento-escenario.md` (escenario de ransomware) y `06-metodologia-puntuacion.md` (fórmulas).

## 1. Marco de respuesta a incidentes

| Fuente | Qué aporta al proyecto | Dónde se aplica |
|---|---|---|
| [NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) — *Incident Response Recommendations and Considerations for Cybersecurity Risk Management* | Integra la respuesta a incidentes en la gestión del riesgo; orienta la coordinación entre detección, contención, erradicación, recuperación y lecciones aprendidas. | Secuencia de los siete momentos, After-Action Review, recomendaciones del informe |
| [NIST Cybersecurity Framework 2.0](https://www.nist.gov/cyberframework) | Funciones Gobernar, Identificar, Proteger, Detectar, Responder y Recuperar. | Vocabulario de la simulación y de las recomendaciones |
| [CISA #StopRansomware](https://www.cisa.gov/stopransomware) | Guía pública de prevención y respuesta ante ransomware (aislar, preservar, respaldos desconectados). | Opciones de aislamiento, preservación y verificación de respaldos |

El grafo de siete decisiones es una **simplificación pedagógica propia**: NIST no prescribe esas siete etapas ni sus ponderaciones.

## 2. Técnicas de adversario (MITRE ATT&CK)

| Técnica | Uso en el proyecto |
|---|---|
| [T1078 Valid Accounts](https://attack.mitre.org/techniques/T1078/) | Inicio de sesión anómalo de la cuenta de Finanzas (EV-001) |
| [T1486 Data Encrypted for Impact](https://attack.mitre.org/techniques/T1486/) | Cifrado de documentos, nota de rescate y actividad SMB |
| [T1490 Inhibit System Recovery](https://attack.mitre.org/techniques/T1490/) | Intento bloqueado de borrar copias de recuperación (EV-011) |
| [T1566.001 Spearphishing Attachment](https://attack.mitre.org/techniques/T1566/001/) | Factura con macros (.docm) y contrato en adjunto .html |
| [T1566.002 Spearphishing Link](https://attack.mitre.org/techniques/T1566/002/) | Portal falso de buzón, paquete retenido y código QR de «registro MFA» |
| [T1656 Impersonation](https://attack.mitre.org/techniques/T1656/) | Fraude del CEO desde un correo gratuito |
| [T1586.002 Compromise Accounts: Email Accounts](https://attack.mitre.org/techniques/T1586/002/) | Cambio de cuenta bancaria enviado desde la cuenta real de un proveedor |

Una consulta DNS, un hash o una conexión externa no bastan para atribuir un actor ni para afirmar exfiltración; el proyecto distingue entre evidencia sospechosa, inferida y confirmada.

## 3. Autenticación de correo y phishing

| Fuente | Qué establece | Cómo se refleja en el laboratorio |
|---|---|---|
| [RFC 7208 — SPF](https://www.rfc-editor.org/rfc/rfc7208) | Qué servidores pueden enviar correo en nombre de un dominio. | `spf=pass/softfail/fail` en los encabezados técnicos |
| [RFC 6376 — DKIM](https://www.rfc-editor.org/rfc/rfc6376) | Firma criptográfica del mensaje por el dominio firmante. | `dkim=pass/none` |
| [RFC 7489 — DMARC](https://www.rfc-editor.org/rfc/rfc7489) | Alineación entre el dominio visible y los resultados de SPF/DKIM, y política del dominio. | `dmarc=pass/fail` |
| [CISA, NSA, FBI y MS-ISAC — *Phishing Guidance: Stopping the Attack Cycle at Phase One*](https://www.cisa.gov/resources-tools/resources/phishing-guidance-stopping-attack-cycle-phase-one) | Phishing como vector inicial; robo de credenciales y malware; medidas para usuarios y organizaciones. | Lecciones de cada correo y respuestas adecuadas (reportar, verificar por otro canal) |
| [MITRE ATT&CK T1566 Phishing](https://attack.mitre.org/techniques/T1566/) | Subtécnicas de adjunto, enlace y servicio. | Técnica mostrada en cada retroalimentación |

**Criterio didáctico central:** SPF, DKIM y DMARC prueban que un correo viene del dominio que dice, **no** que quien escribe tenga buenas intenciones. Por eso el laboratorio incluye dos correos maliciosos con autenticación correcta (el contrato desde un dominio registrado por el atacante y el proveedor con la cuenta comprometida) y tres legítimos, uno de ellos con plazo, para entrenar también contra las falsas alarmas.

## 4. Datos ficticios y recursos reservados

- **Dominios:** todos usan el TLD reservado `.example` ([RFC 2606](https://www.rfc-editor.org/rfc/rfc2606)); no pertenecen a ninguna organización real. Una prueba automatizada lo comprueba.
- **Direcciones IP:** solo de los rangos de documentación `192.0.2.0/24`, `198.51.100.0/24` y `203.0.113.0/24` ([RFC 5737](https://www.rfc-editor.org/rfc/rfc5737)). También se comprueba con una prueba.
- **Empresa y personas:** Corporación Quisqueya Digital y todos los remitentes son ficticios. No se usan marcas reales.
- **Código QR:** ilustrativo; no codifica ninguna dirección y no se puede escanear.
- **Fotografía:** «Santiago de los Caballeros - Monumento a los Héroes de la Restauración 0462», por Phyrexian, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), vía [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?curid=88744314). Se muestra en escala de grises y con crédito en la página de inicio.

## 5. Criterios de seguridad del propio software

| Criterio | Implementación |
|---|---|
| Sin superficie de servidor | SPA estática en GitHub Pages; no hay backend, API, base de datos ni telemetría. |
| Datos mínimos | Solo se pide un nombre para personalizar; no hay registro ni cuentas. Todo queda en LocalStorage del navegador. |
| Validación de entrada | Zod valida el escenario y la sesión guardada; la sesión se reproduce desde el inicio y se compara de forma canónica para detectar corrupción. |
| Sin ejecución dinámica | Las condiciones del escenario se evalúan con una lista cerrada de operadores; no se usa `eval` ni `dangerouslySetInnerHTML`. |
| Escapado | React escapa nombre, justificaciones y textos de correo. |
| Integridad de acciones | Cada decisión exige el contador esperado: se rechazan dobles clics y estados obsoletos. |
| Dependencias | Instalación reproducible con `package-lock.json` y `npm ci`; CI ejecuta formato, pruebas y build en cada cambio. |
| Nada real | No se ejecuta malware, no se contactan hosts y los enlaces del laboratorio no navegan a ningún sitio. |

## 6. Límites declarados

- Las ponderaciones de la simulación y del laboratorio son **educativas**; no son métricas oficiales de NIST, CISA ni MITRE.
- El laboratorio de phishing no mide la capacidad real de detección de una persona ni sustituye un programa de concienciación.
- La constancia acredita participación en un entorno simulado; no es una certificación.
- La lectura directa de CISA debe completarla el equipo antes de atribuirle recomendaciones textuales concretas.
