/**
 * Laboratorio de phishing: bandeja ficticia de Corporación Quisqueya Digital.
 * Todos los dominios usan el TLD reservado `.example` (RFC 2606); ninguna marca es real.
 * Cada zona marcable de un correo tiene un `id`; las pistas (`clues`) apuntan a esas zonas.
 */

export type Verdict = 'phishing' | 'legit';

/** Fragmento del cuerpo: texto plano o una zona que el participante puede marcar. */
export type Segment = string | { zone: string; text: string };

export interface Clue {
  zone: string;
  title: string;
  explain: string;
}

export interface Email {
  id: string;
  from: { name: string; address: string };
  replyTo?: string;
  to: string;
  subject: string;
  date: string;
  auth: { spf: 'pass' | 'fail' | 'softfail'; dkim: 'pass' | 'fail' | 'none'; dmarc: 'pass' | 'fail' };
  body: Segment[][];
  link?: { label: string; href: string };
  attachment?: { name: string; size: string };
  verdict: Verdict;
  clues: Clue[];
  lesson: string;
  technique?: { id: string; name: string };
}

/** Zonas fijas de la cabecera; las del cuerpo se declaran en cada correo. */
export const headerZones = ['from', 'replyTo', 'subject', 'auth', 'link', 'attachment'] as const;

export const company = {
  domain: 'quisqueyadigital.example',
  user: 'analista@quisqueyadigital.example',
};

export const emails: Email[] = [
  {
    id: 'buzon',
    from: { name: 'Soporte TI', address: 'soporte@quisqueyadigitai.example' },
    to: company.user,
    subject: 'URGENTE: su buzón alcanzó el 98 %. Valide su cuenta hoy',
    date: 'mar 24 nov, 07:42',
    auth: { spf: 'fail', dkim: 'none', dmarc: 'fail' },
    body: [
      [{ zone: 'greeting', text: 'Estimado usuario:' }],
      [
        'Su buzón de correo está casi lleno. ',
        {
          zone: 'threat',
          text: 'Si no valida su cuenta en las próximas 2 horas, se eliminarán sus mensajes y se bloqueará el acceso.',
        },
      ],
      ['Para evitarlo, inicie sesión en el portal de verificación:'],
    ],
    link: {
      label: 'portal.quisqueyadigital.example/validar',
      href: 'http://quisqueyadigital.verify-mail.example/login',
    },
    verdict: 'phishing',
    clues: [
      {
        zone: 'from',
        title: 'Dominio imitado',
        explain: 'Dice «quisqueyadigitai» con i en lugar de l. Es un dominio distinto al de la empresa.',
      },
      {
        zone: 'subject',
        title: 'Urgencia artificial',
        explain: 'Mayúsculas, porcentaje alarmante y un plazo: busca que actúes antes de pensar.',
      },
      {
        zone: 'greeting',
        title: 'Saludo genérico',
        explain: 'Soporte interno conoce tu nombre. «Estimado usuario» delata un envío masivo.',
      },
      {
        zone: 'threat',
        title: 'Amenaza con plazo',
        explain: 'Perder el correo en 2 horas es una presión típica para robar credenciales.',
      },
      {
        zone: 'link',
        title: 'El enlace no va a donde dice',
        explain:
          'El texto muestra el portal de la empresa, pero el destino real es verify-mail.example: el nombre de la empresa es solo un subdominio.',
      },
      {
        zone: 'auth',
        title: 'Autenticación fallida',
        explain: 'SPF y DMARC fallan: el servidor que lo envió no está autorizado para ese dominio.',
      },
    ],
    lesson:
      'Antes de escribir tu contraseña, pasa el cursor sobre el enlace y lee el dominio real de derecha a izquierda.',
    technique: { id: 'T1566.002', name: 'Phishing: enlace malicioso' },
  },
  {
    id: 'vacaciones',
    from: { name: 'Marisol Peña · Recursos Humanos', address: 'rrhh@quisqueyadigital.example' },
    to: company.user,
    subject: 'Calendario de vacaciones de diciembre',
    date: 'mar 24 nov, 08:03',
    auth: { spf: 'pass', dkim: 'pass', dmarc: 'pass' },
    body: [
      ['Hola, equipo:'],
      [
        'Ya está disponible el calendario de vacaciones de diciembre. Revisen sus fechas con su supervisor antes del viernes 5.',
      ],
      ['Pueden consultarlo en la intranet, en la sección de RR. HH.:'],
      ['Gracias,', 'Marisol'],
    ],
    link: {
      label: 'intranet.quisqueyadigital.example/vacaciones',
      href: 'https://intranet.quisqueyadigital.example/vacaciones',
    },
    verdict: 'legit',
    clues: [],
    lesson:
      'Remitente del dominio correcto, autenticación válida, enlace que coincide con su texto y ninguna presión: es un correo normal. Desconfiar de todo también tiene un costo.',
  },
  {
    id: 'factura',
    from: { name: 'Suministros del Cibao', address: 'cobros@suministroscibao.example' },
    replyTo: 'pagos.suministroscibao@correo-gratis.example',
    to: 'finanzas@quisqueyadigital.example',
    subject: 'Factura NCF B0100004521 vencida: evite recargos',
    date: 'mar 24 nov, 06:58',
    auth: { spf: 'softfail', dkim: 'none', dmarc: 'fail' },
    body: [
      ['Buenos días:'],
      [
        'Adjuntamos la factura pendiente de noviembre. ',
        { zone: 'macro', text: 'Si el documento aparece protegido, pulse «Habilitar contenido» para verlo.' },
      ],
      [{ zone: 'penalty', text: 'De no recibir el pago hoy se aplicará un recargo del 15 %.' }],
      ['Saludos cordiales,', 'Departamento de Cobros'],
    ],
    attachment: { name: 'Factura_B0100004521.docm', size: '184 KB' },
    verdict: 'phishing',
    clues: [
      {
        zone: 'replyTo',
        title: 'La respuesta va a otra parte',
        explain: 'El remitente parece el proveedor, pero las respuestas van a un correo gratuito ajeno a él.',
      },
      {
        zone: 'attachment',
        title: 'Documento con macros',
        explain: 'Una factura no necesita macros. La extensión .docm puede ejecutar código al abrirse.',
      },
      {
        zone: 'macro',
        title: 'Te piden habilitar el contenido',
        explain:
          'Es justo el paso que activa la macro maliciosa. Es la forma clásica de entrar con ransomware.',
      },
      {
        zone: 'penalty',
        title: 'Presión económica',
        explain: 'Un recargo «hoy» busca que Finanzas abra el archivo sin verificar con el proveedor.',
      },
      {
        zone: 'auth',
        title: 'Autenticación dudosa',
        explain: 'SPF en softfail y DMARC fallido: no hay garantía de que venga del proveedor.',
      },
    ],
    lesson:
      'Ante una factura inesperada, confirma por un canal conocido (el teléfono del contrato, no el del correo) y nunca habilites macros.',
    technique: { id: 'T1566.001', name: 'Phishing: adjunto malicioso' },
  },
  {
    id: 'vpn',
    from: { name: 'Tecnología', address: 'ti@quisqueyadigital.example' },
    to: 'todos@quisqueyadigital.example',
    subject: 'Mantenimiento de la VPN el sábado 29',
    date: 'mar 24 nov, 08:10',
    auth: { spf: 'pass', dkim: 'pass', dmarc: 'pass' },
    body: [
      ['Buenos días:'],
      [
        'El sábado 29, de 10:00 p. m. a 2:00 a. m., la VPN estará fuera de servicio por mantenimiento. No tienen que hacer nada.',
      ],
      [
        'Recuerden: el equipo de Tecnología nunca les pedirá su contraseña por correo. Si reciben un mensaje así, repórtenlo a la extensión 210.',
      ],
      ['Equipo de Tecnología'],
    ],
    verdict: 'legit',
    clues: [],
    lesson:
      'Informa, no pide nada, no tiene enlaces ni adjuntos y la autenticación es correcta. Este es el tono de un aviso interno real.',
  },
  {
    id: 'gerencia',
    from: { name: 'Ramón Estévez (Gerente General)', address: 'r.estevez.gerencia@correo-gratis.example' },
    to: 'finanzas@quisqueyadigital.example',
    subject: 'Tarea confidencial',
    date: 'mar 24 nov, 08:21',
    auth: { spf: 'pass', dkim: 'pass', dmarc: 'pass' },
    body: [
      ['Hola,'],
      [
        {
          zone: 'secrecy',
          text: 'Estoy en una reunión y no puedo hablar por teléfono. Esto es confidencial, no lo comentes con nadie.',
        },
      ],
      [
        {
          zone: 'request',
          text: 'Necesito que hagas hoy una transferencia de RD$ 385,000 a un proveedor nuevo.',
        },
        ' Te paso los datos bancarios en cuanto me confirmes.',
      ],
      ['Enviado desde mi celular'],
    ],
    verdict: 'phishing',
    clues: [
      {
        zone: 'from',
        title: 'Correo personal, no corporativo',
        explain:
          'El nombre dice Gerente General, pero la dirección es de un servicio gratuito. El nombre visible lo puede escribir cualquiera.',
      },
      {
        zone: 'secrecy',
        title: 'Secreto e imposible de verificar',
        explain: 'Pedir que no llames ni lo comentes impide justo la verificación que lo desenmascara.',
      },
      {
        zone: 'request',
        title: 'Pago inusual y urgente',
        explain: 'Un proveedor nuevo, una cifra alta y prisa: es el patrón del fraude del CEO (BEC).',
      },
    ],
    lesson:
      'Un phishing no necesita enlaces ni adjuntos, y que pase SPF solo prueba que el correo gratuito es quien dice ser. Verifica pagos por un segundo canal.',
    technique: { id: 'T1656', name: 'Suplantación de identidad' },
  },
  {
    id: 'paquete',
    from: { name: 'EnvíosRD Express', address: 'notificaciones@envios-rd-tracking.example' },
    to: company.user,
    subject: 'Tu paquete está retenido en aduana',
    date: 'mar 24 nov, 07:15',
    auth: { spf: 'pass', dkim: 'none', dmarc: 'fail' },
    body: [
      ['Hola,'],
      [
        'Tu envío #RD-88412 está retenido. ',
        { zone: 'fee', text: 'Para liberarlo debes pagar una tasa de RD$ 95.00 con tarjeta.' },
      ],
      [{ zone: 'deadline', text: 'Si no pagas en 24 horas, el paquete se devolverá al remitente.' }],
    ],
    link: { label: 'Pagar y liberar mi paquete', href: 'https://bit.example/x7Kq2' },
    verdict: 'phishing',
    clues: [
      {
        zone: 'fee',
        title: 'Cobro pequeño con tarjeta',
        explain: 'El monto es bajo para que no lo pienses: lo que buscan son los datos de tu tarjeta.',
      },
      {
        zone: 'deadline',
        title: 'Plazo de 24 horas',
        explain: 'Otra vez la urgencia como palanca.',
      },
      {
        zone: 'link',
        title: 'Enlace acortado',
        explain: 'Un acortador oculta el destino real. Una empresa de envíos usa su propio dominio.',
      },
      {
        zone: 'auth',
        title: 'DMARC fallido y sin firma',
        explain: 'Sin DKIM y con DMARC fallido no hay forma de confiar en el remitente.',
      },
    ],
    lesson:
      '¿Esperabas un paquete? Aun así, entra escribiendo tú la dirección del transportista y busca el número de envío allí.',
    technique: { id: 'T1566.002', name: 'Phishing: enlace malicioso' },
  },
];
