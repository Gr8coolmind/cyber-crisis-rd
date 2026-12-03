# 03. Manual de usuario

Versión 1.2.0. La aplicación se usa desde el navegador y no requiere cuenta, instalación ni conexión a Internet una vez cargada.

## Acceso

- **En línea:** <https://gr8coolmind.github.io/cyber-crisis-rd/>. Es pública: cualquiera puede abrirla, sin registro.
- **En un equipo propio:** con Node 22 o superior, ejecutar `npm ci` y luego `npm run dev`. Se abre en `http://127.0.0.1:5173/`. Para la versión de producción: `npm run build` y `npm run preview` (`http://127.0.0.1:4173/`).

## 1. Empezar la simulación

1. En **Inicio**, escribe tu nombre en «¿Cómo te llamas?». Es obligatorio, pero **no es un registro**: solo se usa para hablarte durante el incidente y para la constancia, y se guarda únicamente en ese navegador (LocalStorage).
2. Pulsa **Iniciar simulación** o la tecla Enter. Si ya hay una sesión guardada, se pide confirmar su reemplazo; **Continuar** retoma la sesión anterior.
3. A partir de ahí, la barra superior muestra «De turno: <tu nombre>» y la hora narrativa del incidente.

## 2. Gestionar el incidente

1. **Centro de operaciones.** Muestra los tres indicadores (propagación, impacto operativo y preservación de evidencia). Tras cada decisión, el número cuenta hasta su nuevo valor y aparece el cambio: verde si mejora, rojo si empeora. Debajo están la topología (los equipos comprometidos laten en rojo), el registro de operaciones y la gráfica de evolución.
2. **Gráfica de evolución.** El eje va de *Inicio* a *D7* (siete decisiones). La línea crece hacia la derecha con cada decisión. La línea punteada marca el umbral crítico (65). Al pasar el cursor se ven los valores exactos y la hora; «Ver datos de evolución» muestra la misma información en tabla.
3. **Visor de evidencias.** Filtra por categoría o busca por ID, activo o registro. Pulsa un ID para leer fuente, registro, confianza e interpretación. «No descubierta» y «perdida» son estados distintos: una evidencia perdida no se recupera.
4. **Inteligencia y MITRE.** Relaciona las evidencias disponibles con técnicas de MITRE ATT&CK. Los enlaces oficiales necesitan Internet; la simulación no.
5. **Decidir.** En «Situación actual», elige una intervención habilitada (las bloqueadas explican por qué), escribe una justificación técnica (mínimo 8 caracteres) y pulsa **Registrar decisión**. Confirma para aplicar las consecuencias; **Volver** cancela.
6. **Asistente SOC.** Responde sobre EDR, SIEM, IOC, ransomware, una evidencia (por ejemplo «EV-005») o una pista. Es un motor de reglas, no un chat de IA generativa.

## 3. Cerrar el escenario y obtener la constancia

1. Tras la séptima decisión, abre **Informe final**. La puntuación cuenta hasta su valor y se muestra el desenlace: éxito, parcial o crisis.
2. Debajo aparece la **vista previa de tu constancia**, con tu nombre, el resultado, la puntuación, la fecha y un código de verificación. Pulsa **Descargar constancia (PDF)**.
3. **Informe PDF** descarga el informe técnico completo de la ruta (`Cyber-Crisis-RD-INC-2026-001.pdf`). Antes de terminar, el informe se marca como provisional.
4. **After-Action Review** permite elegir un momento y comparar una alternativa desde ese estado histórico. Tu sesión original no cambia.

El código de verificación (`CCRD-XXXX-XXXX`) depende del escenario, su versión, el nombre y la secuencia de decisiones. Repetir la misma ruta con el mismo nombre produce el mismo código. No es una firma criptográfica ni una certificación.

## 4. Laboratorio de phishing

Diez correos ficticios de la bandeja de Finanzas: siete maliciosos y tres legítimos. Por cada correo:

1. **Marca** las partes sospechosas haciendo clic sobre ellas (asunto, remitente, «Responder a», frases del cuerpo, enlace, código QR, adjunto o encabezados). Se activan también con Tab y Enter.
2. **Inspecciona.** Pasa el cursor (o el foco) por el enlace para ver su destino real en la barra inferior. Abre «Ver encabezados técnicos» para leer `Return-Path`, `Received` y `Authentication-Results` (SPF, DKIM, DMARC).
3. **Clasifica:** «Es legítimo» o «Es phishing». Puedes «Cambiar clasificación» mientras no hayas respondido.
4. **Responde** a «¿Qué haces ahora?» eligiendo una de tres acciones.
5. Lee la retroalimentación: indicadores encontrados (verde) y omitidos (rojo), zonas marcadas sin indicador (tachadas), si tu respuesta fue adecuada, la lección y la técnica MITRE.

**Puntuación por correo (0 a 100):** 50 por la clasificación correcta, 30 repartidos entre los indicadores encontrados, 20 por la respuesta adecuada, y −10 por cada zona marcada que no era un indicador.

Al terminar los diez correos aparece tu resumen: aciertos, media, respuestas adecuadas y un gráfico de **qué tipos de indicadores detectas** (remitente, urgencia, enlaces y QR, adjuntos, encabezados, lo que te piden hacer). Escribe tu nombre y descarga la constancia del laboratorio.

El código QR del laboratorio es ilustrativo: no contiene ninguna dirección y no se puede escanear.

## 5. Modo presentación

Pulsa la tecla **P** (o el botón con el icono de pantalla en la barra superior) para ampliar la interfaz al proyectar. Se recuerda entre visitas. No se activa mientras escribes en un campo de texto.

## 6. Reiniciar

El botón de reinicio de la barra superior abre un diálogo; **Cancelar** conserva la sesión y **Reiniciar y reemplazar** borra el historial de ese navegador (se conserva el nombre). Descarga antes el informe o la constancia si los necesitas. No hay sincronización entre dispositivos ni cuentas.

## 7. Errores y accesibilidad

- Si LocalStorage está bloqueado o lleno, aparece un aviso y la sesión sigue en memoria: cerrar la pestaña puede perder el avance.
- Una sesión corrupta o de una versión incompatible no se acepta; inicia una nueva.
- Las decisiones duplicadas o con condiciones incumplidas se rechazan sin modificar el historial.
- Navegación con Tab y Shift+Tab; Enter o Espacio activan botones y zonas del correo. «Saltar al contenido» lleva al área principal.
- Las gráficas tienen tabla de datos equivalente. Los estados de activos se indican también en texto.
- Si el sistema operativo pide **reducir el movimiento**, todas las animaciones se desactivan y el contenido aparece directamente.
- Se recomienda una sola pestaña del simulador para evitar escrituras simultáneas.
