# 02. Escenario ransomware

## Organización y apertura

Corporación Quisqueya Digital, S.R.L. es ficticia. Opera servicios comerciales y administrativos en Santiago de los Caballeros, República Dominicana: 60 empleados, 45 estaciones, 4 servidores y cinco departamentos (Administración, Finanzas, Recursos Humanos, Tecnología y Operaciones). Se modelan nueve activos principales, no los 49 endpoints individuales.

El 24 de noviembre de 2026 a las 08:15 AST, Finanzas reporta documentos inaccesibles. El EDR simulado señala modificaciones masivas en PC-FIN-01, actividad de red sospechosa y una nota de rescate. El participante es analista SOC y coordina con los responsables de la empresa.

## Grafo y ramificación

```mermaid
flowchart TD
  I[1 Respuesta inicial] -->|Aislar| L[2 Alcance local por comprobar]
  I -->|Demorar o reiniciar| A[2 Exposición ampliada]
  L --> P[3 Preservación]
  A --> P
  P --> C[4 Contención y escalamiento]
  C --> B[5 Respaldos]
  B --> E[6 Erradicación]
  E --> R[7 Recuperación]
  R --> F[Evaluación de la ruta]
```

La convergencia no reinicia el estado. Demorar compromete PC-FIN-02 y SRV-FILES; investigar solo el host inicial deja actividad en SRV-FILES sin delimitar. Reiniciar pierde EV-006; limpiar pierde EV-006 y EV-009. Contención coordinada activa revocación de sesiones y escalamiento. La erradicación integral requiere alcance investigado y contención coordinada. La copia desconectada está disponible para verificarse; su ensayo permite EV-012. Reconectar sin validación produce reinfección y nunca cuenta como recuperación exitosa.

La alternativa de mantener aislamiento permite terminar el ejercicio sin presentar la crisis como resuelta. Todos los recorridos habilitados terminan tras siete intervenciones; no existe obligación artificial de elegir una alternativa riesgosa para avanzar.

## Evidencias

| ID | Contenido | Asociación y acceso |
|---|---|---|
| EV-001 | Inicio de sesión anómalo | T1078 inferida; correlación integral |
| EV-002 | Fallos de autenticación | Sospechosa; correlación integral |
| EV-003 | Conexión a 203.0.113.25 | Sospechosa; investigar alcance |
| EV-004 | DNS sync-update.example | Sospechosa; correlación integral |
| EV-005 | Alerta EDR de cambios masivos | T1486 inferida; inicial |
| EV-006 | Archivo sospechoso en memoria | Volátil; adquisición y ausencia de pérdida previa |
| EV-007 | Documentos cifrados | T1486 confirmada en el escenario; inicial |
| EV-008 | Nota de rescate | T1486, contexto de impacto; inicial |
| EV-009 | SHA-256 ficticio de registros | Adquisición o exportación; no prueba de malicia |
| EV-010 | Actividad SMB | T1486 inferida; demora o correlación |
| EV-011 | Inhibición de recuperación bloqueada | T1490, intento confirmado; contención o demora |
| EV-012 | Prueba de copia desconectada | Verificar respaldo |

Las marcas temporales de registros representan producción del artefacto; el acceso del analista se registra por el momento de desbloqueo. Son datos narrativos, no una captura real. Confianza expresa una valoración educativa, no una probabilidad calibrada. IP de activos en 192.0.2.0/24; destino externo en 203.0.113.0/24; dominio `.example`.

## Fundamentos y límites

[NIST SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) integra respuesta con gestión del riesgo del [CSF](https://www.nist.gov/cyberframework). De esa orientación se deriva aquí la coordinación de investigación, contención, recuperación y aprendizaje. El grafo de siete decisiones es una simplificación pedagógica propia, no fases obligatorias dictadas por NIST.

[T1078](https://attack.mitre.org/techniques/T1078/) describe abuso de cuentas existentes; [T1486](https://attack.mitre.org/techniques/T1486/) cifrado que afecta disponibilidad; [T1490](https://attack.mitre.org/techniques/T1490/) inhibición de recuperación. Una consulta DNS, un hash o una conexión externa no bastan para atribuir un actor o afirmar exfiltración. No se incorporan técnicas adicionales sin sustento.

[CISA StopRansomware](https://www.cisa.gov/stopransomware) complementa estas fuentes con orientación práctica ante ransomware: aislar los sistemas afectados, preservar evidencia y mantener respaldos desconectados y verificados. El Grupo 2 revisó directamente la guía. Las reglas numéricas son propias del simulador; no se atribuyen a CISA ni a NIST.
