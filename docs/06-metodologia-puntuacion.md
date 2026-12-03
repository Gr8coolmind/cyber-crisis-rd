# 06. Metodología de puntuación

## Indicadores y fórmula

Propagación P, impacto operativo I y preservación E pertenecen a [0,100]. Inicial: P=35, I=25, E=80. Cada transición suma deltas y aplica límites. P representa exposición actual; el historial de activos afectados conserva daño acumulado incluso si P vuelve a cero.

**S = 0.40 × (100 − P) + 0.35 × (100 − I) + 0.25 × E**.

Se redondea a dos decimales. La interfaz puede mostrar uno; el informe conserva el valor del motor. Las ponderaciones fueron propuestas para este ejercicio: no son métricas, umbrales ni certificaciones oficiales de NIST.

## Prioridad de clasificación

1. **Crítica:** S < 50, P ≥ 65, I ≥ 75, o amenaza activa con riesgo grave. Este último se operacionaliza como ausencia de contención o flag de reinfección.
2. **Éxito:** S ≥ 80, P ≤ 25, I ≤ 30, E ≥ 70, amenaza erradicada y recuperación validada.
3. **Parcial:** cualquier otro resultado que no cumpla condiciones críticas.

La evaluación antes de siete decisiones es provisional. Una amenaza activa contenida puede terminar como parcial si no cumple los otros umbrales críticos; no se confunde contención con erradicación.

## Reglas y justificación

| Acción | ΔP | ΔI | ΔE | Razón educativa |
|---|---:|---:|---:|---|
| Aislamiento inmediato | -25 | +5 | 0 | Reduce exposición; interrumpe el host |
| Demorar aislamiento | +15 | +10 | +5 | Hay más telemetría, pero también expansión |
| Reiniciar sin adquisición | +5 | +10 | -30 | Persistencia sigue y memoria se pierde |
| Correlacionar alcance | -5 | +5 | +5 | Reduce incertidumbre, exige recursos |
| Revisar solo host | +10 | 0 | 0 | El alcance incompleto deja SMB expuesto |
| Adquirir memoria y registros | 0 | +5 | +15 | Conserva evidencia disponible |
| Exportar solo registros | 0 | 0 | +5 | Conservación parcial sin contexto de memoria |
| Limpiar sin preservar | +5 | +10 | -35 | Destruye artefactos y no asegura erradicación |
| Contención coordinada | -20 | +10 | 0 | Limita expansión y revoca accesos; corta servicios |
| Contener solo host | -5 | +5 | 0 | Reducción limitada de exposición |
| Vigilar sin contener | +20 | +15 | -5 | Se afectan más recursos |
| Proteger y verificar copia | -5 | +5 | +5 | Acredita una fuente de recuperación |
| Proteger sin verificar | -5 | 0 | 0 | Reduce exposición, integridad pendiente |
| Repositorio conectado | +15 | +15 | -5 | La copia en línea queda expuesta |
| Erradicación integral | -20 | +5 | 0 | Reconstrucción, credenciales y validación |
| Eliminar solo muestra | -5 | 0 | -5 | Puede subsistir persistencia |
| Mantener aislamiento | -10 | +10 | +5 | Conserva investigación a costa de disponibilidad |
| Restauración validada | -5 | -30 | 0 | Mejora operación tras cumplir prerrequisitos |
| Recuperación pendiente | -5 | +5 | 0 | Aislamiento con interrupción residual |
| Reconectar sin validar | +25 | +25 | -5 | Reinfección simulada |

Los deltas representan un modelo pedagógico determinista, no mediciones físicas. La evidencia perdida no puede desbloquearse otra vez aunque el indicador global de preservación mejore por otros registros.

## Rutas comprobables

| Ruta | Secuencia de IDs | P/I/E final | S | Resultado |
|---|---|---|---:|---|
| Referencia | isolate, scope-local, capture, contain-all, verify, eradicate-full, restore | 0/30/100 | 89.50 | Éxito |
| Parcial | isolate, scope-local, logs, contain-all, protect, eradicate-full, defer | 0/55/90 | 78.25 | Parcial |
| Crítica | delay, local-spread, wipe, monitor, online, clean, unsafe | 100/100/30 | 7.50 | Crítica |

Resultados obtenidos mediante el motor, conservados en `verification/routes.json`. La búsqueda exhaustiva encuentra 711 rutas habilitadas: 3 de éxito, 142 parciales y 566 críticas. La frecuencia cuenta combinaciones, no representa probabilidades reales ni distribución de desempeño estudiantil.

## Fortalezas y recomendaciones

Cada opción declara fundamento, calidad educativa (fortaleza, riesgo o compromiso) y recomendación. La evaluación selecciona únicamente las decisiones presentes en el historial y agrega dos recomendaciones generales explícitas. No hay análisis de lenguaje natural de la justificación: se conserva para revisión humana. No afirmar que una justificación técnicamente incorrecta fue validada por la herramienta.

## Laboratorio de phishing

Cada correo se puntúa de 0 a 100:

**Puntos = 50 × clasificación correcta + 30 × (indicadores encontrados ÷ indicadores del correo) + 20 × respuesta adecuada − 10 × zonas marcadas sin indicador**

- En un correo legítimo (sin indicadores), los 30 puntos de indicadores se otorgan si la clasificación es correcta.
- El resultado se redondea y se limita a 0–100. Una clasificación equivocada nunca aprueba: como máximo suma 20 por la respuesta, menos las falsas alarmas.
- La media del laboratorio es el promedio redondeado de los diez correos.

| Ejemplo (correo del buzón, 6 indicadores) | Puntos |
|---|---:|
| Clasificación correcta, 6 indicadores, respuesta adecuada | 100 |
| Clasificación correcta, 3 indicadores, respuesta adecuada | 85 |
| Clasificación correcta, 6 indicadores, respuesta inadecuada | 80 |
| Correo legítimo bien clasificado con una zona marcada de más | 90 |
| Clasificación equivocada | 0 |

Las familias del resumen final son: remitente y dominio, urgencia y presión, enlaces y QR, adjuntos, encabezados SPF/DKIM/DMARC, y lo que te piden hacer. Estas ponderaciones son educativas y las define el proyecto.
