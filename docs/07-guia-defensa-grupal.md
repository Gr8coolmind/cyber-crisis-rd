# 07. Guía de defensa grupal

## Preparación

Abrir la versión publicada (<https://gr8coolmind.github.io/cyber-crisis-rd/>) o, sin Internet, instalar con `npm ci`, ejecutar `npm test` y `npm run build` y abrir `npm run preview`. Pulsar **P** para el modo presentación. Llevar una copia del proyecto y el PDF generado. No depender de Internet durante la demostración. Repartir los bloques siguientes entre los integrantes reales; esta guía no inventa nombres ni presupone cuántas personas integran el grupo.

## Guion sugerido de 12 a 15 minutos

| Tiempo | Bloque | Evidencia que mostrar |
|---|---|---|
| 0–2 min | Problema, contexto dominicano y propósito educativo | Inicio y empresa ficticia |
| 2–4 min | Arquitectura y separación de responsabilidades | Diagrama; JSON; firma de `decide` |
| 4–6 min | Demostración de consecuencias | Nombre del participante; aislar; cambio de indicadores; topología y gráfica |
| 6–7 min | Laboratorio de phishing | Un correo: marcar, ver destino real y encabezados, clasificar, responder |
| 7–9 min | Seguridad y trazabilidad | before/after, pérdida de memoria, restauración bloqueada |
| 9–11 min | Evaluación y revisión | Fórmula, tres desenlaces, contrafactual desde snapshot |
| 11–13 min | Informe, constancia y validación | Vista previa y PDF de la constancia, informe PDF, 49 pruebas y rutas exhaustivas |
| 13–15 min | Limitaciones, uso de IA y preguntas | Registro de IA, revisiones humanas pendientes |

Para mostrar dos rutas, finalizar una y descargar su PDF antes de reiniciar. No editar LocalStorage en vivo para simular resultados. Si el tiempo de exposición es corto, usar los resultados reproducibles documentados y aclarar que proceden de pruebas automatizadas.

## Preguntas previsibles

**¿Por qué no es un cuestionario?** Las opciones aplican efectos persistentes, modifican activos, pierden o desbloquean evidencia y cambian prerrequisitos. El resultado no es una suma de aciertos.

**¿Por qué puede bajar propagación aunque ya haya daños?** P es exposición actual. `affected` conserva los activos afectados históricamente y el informe los muestra aunque estén recuperados.

**¿Qué impide restaurar sobre una amenaza activa?** Requisitos declarados de la opción y una invariante del motor: recuperación validada necesita erradicación y respaldo verificado.

**¿Cómo se asegura reproducibilidad?** No hay aleatoriedad ni tiempo real en las transiciones. Mismo escenario, secuencia y estado inicial producen los mismos snapshots. La persistencia reproduce la ruta completa.

**¿El asistente utiliza IA generativa?** No. Busca conceptos y aplica reglas sobre estado y evidencia disponible. No evalúa semánticamente la justificación del participante.

**¿La puntuación es oficial?** No. La fórmula y las ponderaciones son educativas; las fuentes fundamentan prácticas, no los valores numéricos.

**¿Es antifraude?** No. La reproducción detecta corrupción e inconsistencia local; un usuario con control del navegador puede construir otra ruta válida. No es plataforma de certificación.

**¿Se puede usar en un SOC real?** No como herramienta operativa. No descubre activos, no contiene hosts reales y no sustituye procedimientos profesionales. Su función es formación universitaria.

**¿Qué aportó IA y qué validaron los integrantes?** Mostrar el registro de uso. Distinguir generación asistida, ejecución de pruebas por el agente y revisiones realmente efectuadas por estudiantes.

## Ensayo pendiente del equipo

Cada integrante debe explicar al menos una transición, interpretar dos evidencias, reproducir una ruta y justificar una limitación. Documentar fecha y resultado de estos ensayos antes de entregar. El profesor debe revisar la dificultad y coherencia de las ponderaciones; no se garantiza una calificación de 100 puntos.

## Preguntas sobre el laboratorio de phishing

**¿Por qué hay correos maliciosos con SPF, DKIM y DMARC correctos?** Porque esos controles prueban el dominio, no la intención. Un atacante puede registrar su propio dominio (contrato con adjunto `.html`) o escribir desde la cuenta comprometida de un proveedor real (cambio de cuenta bancaria).

**¿Por qué se descuentan puntos por marcar de más?** Para que el ejercicio premie el análisis y no marcar todo el correo. La regla es explícita en pantalla: −10 por cada zona marcada que no era un indicador.

**¿Por qué incluir correos legítimos?** Para practicar también la decisión de no reportar: uno de ellos tiene un plazo real y no es phishing.

**¿El QR funciona?** No. Es un dibujo con la forma de un QR que no contiene ninguna dirección.
