/**
 * Laboratorio de phishing: bandeja ficticia de Corporación Quisqueya Digital.
 * Todos los dominios usan el TLD reservado `.example` (RFC 2606); ninguna marca es real.
 * Cada zona marcable de un correo tiene un `id`; las pistas (`clues`) apuntan a esas zonas.
 */

export type Verdict = 'phishing' | 'legit';

/** Fragmento del cuerpo: texto plano o una zona que el participante puede marcar. */
export type Segment = string | { zone: string; text: string };

/** Familia del indicador: sirve para el resumen final por tipo de pista. */
export type ClueKind = 'remitente' | 'urgencia' | 'enlace' | 'adjunto' | 'autenticacion' | 'peticion';

export const clueKinds: Record<ClueKind, string> = {
  remitente: 'Remitente y dominio',
  urgencia: 'Urgencia y presión',
  enlace: 'Enlaces y códigos QR',
  adjunto: 'Adjuntos',
  autenticacion: 'Encabezados SPF, DKIM y DMARC',
  peticion: 'Lo que te piden hacer',
};

export interface Clue {
  zone: string;
  kind: ClueKind;
  title: string;
  explain: string;
}

/** Qué hace el participante después de clasificar el correo. Solo una opción es la adecuada. */
export interface Response {
  id: string;
  text: string;
  ok: boolean;
  why: string;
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
  /** Código QR dibujado en el cuerpo: su destino no se puede inspeccionar con el cursor. */
  qr?: { caption: string };
  /** Mensaje anterior del hilo, citado al pie. */
  quote?: { from: string; date: string; text: string };
  /** Servidor que entregó el correo (IP de los rangos de documentación, RFC 5737). */
  relay: string;
  returnPath: string;
  verdict: Verdict;
  clues: Clue[];
  responses: Response[];
  lesson: string;
  technique?: { id: string; name: string };
}

/** Zonas fijas de la cabecera; las del cuerpo se declaran en cada correo. */
export const headerZones = ['from', 'replyTo', 'subject', 'auth', 'link', 'attachment', 'qr'] as const;

export const company = {
  domain: 'quisqueyadigital.example',
  user: 'analista@quisqueyadigital.example',
};

const hilo: Email = {
  id: 'hilo',
  from: { name: 'Redes del Caribe · Ventas', address: 'ventas@redescaribe.example' },
  to: 'finanzas@quisqueyadigital.example',
  subject: 'RE: Orden de compra OC-0457 · switches y access points',
  date: 'mar 24 nov, 07:31',
  auth: { spf: 'pass', dkim: 'pass', dmarc: 'pass' },
  relay: 'mail.redescaribe.example [192.0.2.88]',
  returnPath: 'ventas@redescaribe.example',
  body: [
    ['Buenos días:'],
    ['Gracias por la orden de compra, ya la estamos preparando.'],
    [
      {
        zone: 'bank',
        text: 'Por una auditoría interna cambiamos de banco: el pago de la factura FAC-2291 debe hacerse a la nueva cuenta, no a la que tienen registrada.',
      },
      ' Le comparto los datos en cuanto me confirme.',
    ],
    [{ zone: 'rush', text: 'Le agradecemos procesarlo hoy para no retrasar la entrega.' }],
    ['Saludos,', 'Equipo de Ventas'],
  ],
  quote: {
    from: 'Finanzas · Quisqueya Digital',
    date: 'lun 23 nov, 16:05',
    text: 'Adjuntamos la orden de compra OC-0457 por 24 switches y 30 access points. Quedamos atentos a la factura.',
  },
  verdict: 'phishing',
  clues: [
    {
      zone: 'bank',
      kind: 'peticion',
      title: 'Cambio de cuenta bancaria',
      explain:
        'Es el indicador central del fraude a proveedores: el correo es auténtico porque la cuenta del proveedor fue tomada.',
    },
    {
      zone: 'rush',
      kind: 'urgencia',
      title: 'Prisa por pagar hoy',
      explain: 'Busca que el pago salga antes de que alguien llame al proveedor.',
    },
  ],
  responses: [
    {
      id: 'a',
      text: 'Confirmar el cambio por teléfono con el contacto del contrato antes de pagar.',
      ok: true,
      why: 'El atacante controla el correo del proveedor, no su teléfono. Un cambio de cuenta siempre se confirma fuera del correo.',
    },
    {
      id: 'b',
      text: 'Responder en el mismo hilo para que confirmen los datos.',
      ok: false,
      why: 'El hilo está en manos del atacante: confirmará todo lo que le preguntes.',
    },
    {
      id: 'c',
      text: 'Pagar: el correo viene del dominio real del proveedor.',
      ok: false,
      why: 'SPF, DKIM y DMARC prueban el dominio, no quién está escribiendo desde él.',
    },
  ],
  lesson:
    'Todo lo técnico pasa porque el atacante responde desde la cuenta real del proveedor, dentro de un hilo real. Aquí el único indicador es lo que te piden.',
  technique: { id: 'T1586.002', name: 'Cuentas de correo comprometidas' },
};

const firma: Email = {
  id: 'firma',
  from: { name: 'FirmaDocs Online', address: 'notificaciones@firmadocs-online.example' },
  to: company.user,
  subject: 'Ramón Estévez le envió «Contrato de servicios 2027» para firmar',
  date: 'mar 24 nov, 07:55',
  auth: { spf: 'pass', dkim: 'pass', dmarc: 'pass' },
  relay: 'mail.firmadocs-online.example [203.0.113.9]',
  returnPath: 'notificaciones@firmadocs-online.example',
  body: [
    ['Hola:'],
    ['Tiene un documento pendiente de firma. El remitente solicitó su revisión hoy.'],
    [
      {
        zone: 'login',
        text: 'Abra el archivo adjunto e inicie sesión con el usuario y la contraseña de su correo corporativo para ver el documento.',
      },
    ],
    ['Este mensaje fue enviado automáticamente. No responda.'],
  ],
  attachment: { name: 'Contrato_Servicios_2027.html', size: '12 KB' },
  verdict: 'phishing',
  clues: [
    {
      zone: 'from',
      kind: 'remitente',
      title: 'Un servicio que la empresa no usa',
      explain:
        'El nombre del gerente aparece en el asunto, pero el remitente es una plataforma desconocida. Cualquiera puede escribir ese nombre.',
    },
    {
      zone: 'attachment',
      kind: 'adjunto',
      title: 'Adjunto .html',
      explain:
        'Un .html se abre en el navegador sin pasar por un enlace: muestra un formulario falso y esquiva los filtros de URL.',
    },
    {
      zone: 'login',
      kind: 'peticion',
      title: 'Te pide la contraseña del correo',
      explain: 'Ningún documento legítimo necesita la contraseña de tu correo para mostrarse.',
    },
  ],
  responses: [
    {
      id: 'a',
      text: 'Reportarlo y preguntar a la gerencia, por el canal interno, si envió un contrato.',
      ok: true,
      why: 'Dos minutos de verificación con la persona real resuelven la duda sin exponer tu cuenta.',
    },
    {
      id: 'b',
      text: 'Abrir el .html para ver de qué contrato se trata.',
      ok: false,
      why: 'El archivo es el formulario falso: lo que escribas viaja al atacante.',
    },
    {
      id: 'c',
      text: 'Iniciar sesión para ver el documento y cambiar la contraseña después.',
      ok: false,
      why: 'Las credenciales robadas se usan en minutos, y algunas páginas roban también la sesión ya autenticada con MFA.',
    },
  ],
  lesson:
    'Aquí SPF, DKIM y DMARC son correctos: solo prueban que el correo viene de firmadocs-online.example, un dominio que cualquiera puede registrar. La autenticación no es una prueba de confianza.',
  technique: { id: 'T1566.001', name: 'Phishing: adjunto malicioso' },
};

const nomina: Email = {
  id: 'nomina',
  from: { name: 'Recursos Humanos', address: 'rrhh@quisqueyadigital.example' },
  to: 'todos@quisqueyadigital.example',
  subject: 'Hoy cierra la actualización de dependientes del seguro médico',
  date: 'mar 24 nov, 08:30',
  auth: { spf: 'pass', dkim: 'pass', dmarc: 'pass' },
  relay: 'mail.quisqueyadigital.example [192.0.2.10]',
  returnPath: 'rrhh@quisqueyadigital.example',
  body: [
    ['Buenos días:'],
    [
      'Hoy a las 5:00 p. m. cierra el plazo para actualizar dependientes del seguro médico. Si no tiene cambios, no tiene que hacer nada.',
    ],
    ['El formulario está en la intranet, con su usuario de siempre:'],
    ['Recursos Humanos'],
  ],
  link: {
    label: 'intranet.quisqueyadigital.example/seguro',
    href: 'https://intranet.quisqueyadigital.example/seguro',
  },
  verdict: 'legit',
  clues: [],
  responses: [
    {
      id: 'a',
      text: 'Revisar si tengo cambios y, si aplica, actualizarlos en la intranet.',
      ok: true,
      why: 'El enlace coincide con su destino, el dominio es el correcto y no te pide nada fuera de la intranet.',
    },
    {
      id: 'b',
      text: 'Reportarlo como phishing porque tiene un plazo para hoy.',
      ok: false,
      why: 'Una fecha límite por sí sola no es un indicador. Falta todo lo demás: amenaza, remitente raro o enlace engañoso.',
    },
    {
      id: 'c',
      text: 'Ignorarlo por si acaso.',
      ok: false,
      why: 'Perderías un trámite real. Desconfiar de todo también tiene un costo.',
    },
  ],
  lesson:
    'Tiene plazo, pero no amenaza ni pide credenciales por correo, el enlace va a la intranet y la autenticación es correcta. Que haya una fecha no basta para llamarlo phishing.',
};

const qr: Email = {
  id: 'qr',
  from: { name: 'Seguridad TI', address: 'seguridad@quisqueyadigital-mfa.example' },
  to: company.user,
  subject: 'Acción requerida: vuelva a registrar su MFA antes del viernes',
  date: 'mar 24 nov, 07:08',
  auth: { spf: 'pass', dkim: 'none', dmarc: 'fail' },
  relay: 'out.quisqueyadigital-mfa.example [203.0.113.200]',
  returnPath: 'seguridad@quisqueyadigital-mfa.example',
  body: [
    ['Estimado colaborador:'],
    [
      'Por una actualización de seguridad, todas las cuentas deben volver a registrar la autenticación multifactor.',
    ],
    [
      {
        zone: 'mobile',
        text: 'Escanee el código con su teléfono personal; el registro no funciona desde la computadora.',
      },
    ],
    [{ zone: 'cutoff', text: 'Las cuentas no registradas se desactivarán el viernes a las 6:00 p. m.' }],
  ],
  qr: { caption: 'Registro MFA · Quisqueya Digital' },
  verdict: 'phishing',
  clues: [
    {
      zone: 'from',
      kind: 'remitente',
      title: 'Dominio con añadido',
      explain:
        'quisqueyadigital-mfa.example no es quisqueyadigital.example: un guion y una palabra bastan para que sea otro dominio.',
    },
    {
      zone: 'qr',
      kind: 'enlace',
      title: 'El destino está escondido en un QR',
      explain:
        'Un QR no se puede inspeccionar con el cursor y los filtros de correo no lo leen como enlace. Esa es su ventaja para el atacante.',
    },
    {
      zone: 'mobile',
      kind: 'peticion',
      title: 'Te saca del equipo protegido',
      explain: 'En el teléfono personal no hay EDR, ni proxy, ni las protecciones del correo corporativo.',
    },
    {
      zone: 'cutoff',
      kind: 'urgencia',
      title: 'Amenaza de desactivación',
      explain: 'El plazo con castigo empuja a escanear sin preguntar.',
    },
    {
      zone: 'auth',
      kind: 'autenticacion',
      title: 'DMARC fallido y sin firma',
      explain: 'El dominio del remitente no protege lo que envía y el mensaje no está firmado.',
    },
  ],
  responses: [
    {
      id: 'a',
      text: 'No escanearlo y reportarlo al SOC.',
      ok: true,
      why: 'Tecnología ya avisó que nunca pide credenciales por correo. El SOC puede buscar el mismo QR en otros buzones.',
    },
    {
      id: 'b',
      text: 'Escanearlo con el teléfono personal, que no tiene datos de la empresa.',
      ok: false,
      why: 'Lo que roban es tu sesión corporativa. Da igual en qué teléfono la escribas.',
    },
    {
      id: 'c',
      text: 'Escanearlo y continuar solo si la página tiene candado.',
      ok: false,
      why: 'El candado solo indica que la conexión está cifrada. Los sitios falsos también lo tienen.',
    },
  ],
  lesson:
    'El QR es un enlace que no puedes leer antes de abrirlo. Si un correo te pide escanear uno para tu cuenta corporativa, verifica primero con Tecnología.',
  technique: { id: 'T1566.002', name: 'Phishing: enlace malicioso (QR)' },
};

const base: Email[] = [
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
    relay: 'mx1.verify-mail.example [203.0.113.45]',
    returnPath: 'bounce-7731@verify-mail.example',
    verdict: 'phishing',
    clues: [
      {
        zone: 'from',
        kind: 'remitente',
        title: 'Dominio imitado',
        explain: 'Dice «quisqueyadigitai» con i en lugar de l. Es un dominio distinto al de la empresa.',
      },
      {
        zone: 'subject',
        kind: 'urgencia',
        title: 'Urgencia artificial',
        explain: 'Mayúsculas, porcentaje alarmante y un plazo: busca que actúes antes de pensar.',
      },
      {
        zone: 'greeting',
        kind: 'remitente',
        title: 'Saludo genérico',
        explain: 'Soporte interno conoce tu nombre. «Estimado usuario» delata un envío masivo.',
      },
      {
        zone: 'threat',
        kind: 'urgencia',
        title: 'Amenaza con plazo',
        explain: 'Perder el correo en 2 horas es una presión típica para robar credenciales.',
      },
      {
        zone: 'link',
        kind: 'enlace',
        title: 'El enlace no va a donde dice',
        explain:
          'El texto muestra el portal de la empresa, pero el destino real es verify-mail.example: el nombre de la empresa es solo un subdominio.',
      },
      {
        zone: 'auth',
        kind: 'autenticacion',
        title: 'Autenticación fallida',
        explain: 'SPF y DMARC fallan: el servidor que lo envió no está autorizado para ese dominio.',
      },
    ],
    responses: [
      {
        id: 'a',
        text: 'Reportarlo con el botón «Reportar phishing» y no abrir el enlace.',
        ok: true,
        why: 'El SOC puede bloquear el dominio y buscar el mismo correo en otros buzones. Tú no te expones.',
      },
      {
        id: 'b',
        text: 'Abrir el enlace solo para comprobar si el portal es real.',
        ok: false,
        why: 'Visitarlo ya confirma que tu dirección está activa y te deja a un paso de escribir la contraseña.',
      },
      {
        id: 'c',
        text: 'Reenviarlo a todo el departamento para advertirles.',
        ok: false,
        why: 'Multiplica las copias del enlace malicioso. El aviso general lo da el SOC, que sabe a quién le llegó.',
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
    relay: 'mail.quisqueyadigital.example [192.0.2.10]',
    returnPath: 'rrhh@quisqueyadigital.example',
    verdict: 'legit',
    clues: [],
    responses: [
      {
        id: 'a',
        text: 'Consultar el calendario en la intranet, como pide RR. HH.',
        ok: true,
        why: 'No hay ningún indicador: es un aviso interno normal y el enlace va a la intranet real.',
      },
      {
        id: 'b',
        text: 'Reportarlo como phishing por precaución.',
        ok: false,
        why: 'Sin indicadores, el reporte consume tiempo del SOC que hace falta para los correos peligrosos.',
      },
      {
        id: 'c',
        text: 'Responder a RR. HH. para que confirme que lo envió.',
        ok: false,
        why: 'Es innecesario: el dominio, la autenticación y el enlace ya lo confirman.',
      },
    ],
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
    relay: 'smtp.correo-gratis.example [198.51.100.77]',
    returnPath: 'pagos.suministroscibao@correo-gratis.example',
    verdict: 'phishing',
    clues: [
      {
        zone: 'replyTo',
        kind: 'remitente',
        title: 'La respuesta va a otra parte',
        explain: 'El remitente parece el proveedor, pero las respuestas van a un correo gratuito ajeno a él.',
      },
      {
        zone: 'attachment',
        kind: 'adjunto',
        title: 'Documento con macros',
        explain: 'Una factura no necesita macros. La extensión .docm puede ejecutar código al abrirse.',
      },
      {
        zone: 'macro',
        kind: 'peticion',
        title: 'Te piden habilitar el contenido',
        explain:
          'Es justo el paso que activa la macro maliciosa. Es la forma clásica de entrar con ransomware.',
      },
      {
        zone: 'penalty',
        kind: 'urgencia',
        title: 'Presión económica',
        explain: 'Un recargo «hoy» busca que Finanzas abra el archivo sin verificar con el proveedor.',
      },
      {
        zone: 'auth',
        kind: 'autenticacion',
        title: 'Autenticación dudosa',
        explain: 'SPF en softfail y DMARC fallido: no hay garantía de que venga del proveedor.',
      },
    ],
    responses: [
      {
        id: 'a',
        text: 'Llamar al proveedor al teléfono del contrato y reportar el correo al SOC.',
        ok: true,
        why: 'Verificas por un canal que el atacante no controla y el SOC puede retener el adjunto en otros buzones.',
      },
      {
        id: 'b',
        text: 'Abrir el adjunto sin habilitar macros, solo para revisarlo.',
        ok: false,
        why: 'Abrir un archivo hostil ya expone el equipo. La verificación va antes de abrir, no después.',
      },
      {
        id: 'c',
        text: 'Responder pidiendo la factura en PDF.',
        ok: false,
        why: 'La respuesta va a la dirección de correo gratuito: estarías hablando con el atacante.',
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
    relay: 'mail.quisqueyadigital.example [192.0.2.10]',
    returnPath: 'ti@quisqueyadigital.example',
    verdict: 'legit',
    clues: [],
    responses: [
      {
        id: 'a',
        text: 'Tomar nota y seguir trabajando: el aviso no pide nada.',
        ok: true,
        why: 'Es informativo, del dominio correcto y con autenticación válida.',
      },
      {
        id: 'b',
        text: 'Reportarlo al SOC por si acaso.',
        ok: false,
        why: 'No hay indicadores. Reportar todo diluye la atención sobre los casos reales.',
      },
      {
        id: 'c',
        text: 'Reenviarlo a Tecnología para preguntar si es real.',
        ok: false,
        why: 'Tecnología ya firmó el mensaje: SPF, DKIM y DMARC son correctos.',
      },
    ],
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
    relay: 'smtp.correo-gratis.example [198.51.100.23]',
    returnPath: 'r.estevez.gerencia@correo-gratis.example',
    verdict: 'phishing',
    clues: [
      {
        zone: 'from',
        kind: 'remitente',
        title: 'Correo personal, no corporativo',
        explain:
          'El nombre dice Gerente General, pero la dirección es de un servicio gratuito. El nombre visible lo puede escribir cualquiera.',
      },
      {
        zone: 'secrecy',
        kind: 'peticion',
        title: 'Secreto e imposible de verificar',
        explain: 'Pedir que no llames ni lo comentes impide justo la verificación que lo desenmascara.',
      },
      {
        zone: 'request',
        kind: 'peticion',
        title: 'Pago inusual y urgente',
        explain: 'Un proveedor nuevo, una cifra alta y prisa: es el patrón del fraude del CEO (BEC).',
      },
    ],
    responses: [
      {
        id: 'a',
        text: 'Confirmar con el gerente por un canal conocido (su extensión o en persona) y reportarlo al SOC.',
        ok: true,
        why: 'El fraude del CEO se cae en cuanto hablas con la persona real por un canal que el atacante no controla.',
      },
      {
        id: 'b',
        text: 'Pedir los datos bancarios para adelantar el trámite.',
        ok: false,
        why: 'Seguir la conversación le da al atacante lo que busca: compromiso y tiempo.',
      },
      {
        id: 'c',
        text: 'Hacer la transferencia: lo pide el gerente general.',
        ok: false,
        why: 'El nombre visible lo escribe cualquiera. La dirección real es de un servicio gratuito.',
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
    relay: 'send.bulkmailer.example [203.0.113.120]',
    returnPath: 'bounces@bulkmailer.example',
    verdict: 'phishing',
    clues: [
      {
        zone: 'fee',
        kind: 'peticion',
        title: 'Cobro pequeño con tarjeta',
        explain: 'El monto es bajo para que no lo pienses: lo que buscan son los datos de tu tarjeta.',
      },
      {
        zone: 'deadline',
        kind: 'urgencia',
        title: 'Plazo de 24 horas',
        explain: 'Otra vez la urgencia como palanca.',
      },
      {
        zone: 'link',
        kind: 'enlace',
        title: 'Enlace acortado',
        explain: 'Un acortador oculta el destino real. Una empresa de envíos usa su propio dominio.',
      },
      {
        zone: 'auth',
        kind: 'autenticacion',
        title: 'DMARC fallido y sin firma',
        explain: 'Sin DKIM y con DMARC fallido no hay forma de confiar en el remitente.',
      },
    ],
    responses: [
      {
        id: 'a',
        text: 'Ignorar el enlace y buscar el envío escribiendo tú la dirección del transportista.',
        ok: true,
        why: 'Si el paquete existe, lo encontrarás en el sitio oficial. Si no, no pierdes nada.',
      },
      {
        id: 'b',
        text: 'Pagar la tasa: es poco dinero.',
        ok: false,
        why: 'El objetivo no son los RD$ 95: son los datos completos de tu tarjeta.',
      },
      {
        id: 'c',
        text: 'Responder pidiendo más detalles del envío.',
        ok: false,
        why: 'Confirmas que tu correo está activo y abres una conversación con el estafador.',
      },
    ],
    lesson:
      '¿Esperabas un paquete? Aun así, entra escribiendo tú la dirección del transportista y busca el número de envío allí.',
    technique: { id: 'T1566.002', name: 'Phishing: enlace malicioso' },
  },
];

const byId = (id: string) => base.find(e => e.id === id)!;

/** Orden de la bandeja: mezcla maliciosos y legítimos, del más evidente al más sutil. */
export const emails: Email[] = [
  byId('buzon'),
  byId('vacaciones'),
  byId('factura'),
  hilo,
  byId('vpn'),
  firma,
  byId('gerencia'),
  nomina,
  qr,
  byId('paquete'),
];
