# 03. Manual de usuario

## Inicio y continuidad

Ejecuta el proyecto siguiendo el README. En Inicio, lee el escenario y escribe un alias opcional de hasta 60 caracteres. No introduzcas nombres completos, identificadores personales ni credenciales. Pulsa **Iniciar simulación**. Si ya existe una sesión, se pide confirmar su reemplazo; **Continuar sesión** conserva el recorrido.

## Operación

1. En Centro de operaciones, observa métricas, activos, severidad y cronología. La cifra de afectados históricos no disminuye al recuperar sistemas.
2. Abre Visor de evidencias. Filtra por categoría o busca por ID, activo o registro. Pulsa un ID para leer fuente, log, confianza e interpretación. No descubierta y perdida son estados distintos.
3. Consulta Inteligencia y MITRE para relacionar solo las evidencias disponibles. Los enlaces oficiales requieren conexión a Internet; la simulación no.
4. En Situación actual, elige una intervención habilitada, escribe una justificación de 8 a 1200 caracteres y pulsa Registrar decisión. Confirma para aplicar las consecuencias.
5. Revisa la última consecuencia, el nuevo estado y la siguiente situación. Cada decisión avanza diez minutos narrativos. El tiempo que dediques a leer no modifica el resultado.
6. Puedes consultar al Asistente SOC por EDR, SIEM, IOC, ransomware, respuesta, una evidencia (por ejemplo EV-005) o una pista contextual. Es un motor de reglas y no un chat de IA generativa.
7. Tras siete decisiones, revisa Informe final y After-Action Review. Elige un momento y compara una alternativa desde su estado histórico. La sesión original no cambia.

## Informe y reinicio

**Descargar PDF** produce `Cyber-Crisis-RD-INC-2026-001.pdf`. Antes del final se marca como provisional. El informe incorpora únicamente evidencia disponible al cierre y enumera pérdidas; cada decisión conserva la lista de evidencia accesible en su momento. Usa un alias con caracteres latinos para máxima compatibilidad con la fuente PDF integrada.

El botón de reinicio de la barra superior abre un diálogo; Cancelar conserva la sesión. Confirmar reemplaza el historial de ese navegador. Descarga el PDF antes si necesitas conservarlo. No hay sincronización entre dispositivos ni cuentas.

## Errores y accesibilidad

Si LocalStorage está bloqueado o lleno, aparece un aviso y se continúa en memoria: cerrar la pestaña puede perder el avance. Una sesión corrupta o de versión incompatible no se acepta; inicia una nueva. Las decisiones duplicadas o con condiciones incumplidas se rechazan sin modificar el historial.

Navega con Tab y Shift+Tab; activa botones con Enter o Espacio. El enlace Saltar al contenido lleva al área principal. El menú compacto conserva nombres accesibles y ayudas. Los gráficos incluyen una tabla de datos desplegable. Todas las condiciones de activos también se indican en texto. En pantallas estrechas, las tablas pueden desplazarse horizontalmente.

Se recomienda una sola pestaña del simulador para evitar escrituras simultáneas. No borres datos del navegador durante una sesión que quieras conservar.
