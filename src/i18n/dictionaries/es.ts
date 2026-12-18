import { site } from "@/lib/site";
import type { Dictionary } from "../types";

const legalUpdated = "Última actualización: 14/12/2026.";

export const es: Dictionary = {
  footer: {
    exploreHeading: "Explorar",
    legalHeading: "Información legal",
    businessHeading: "Datos del comercio",
    copyright: "© 2026 Codelaris. Derechos reservados.",
    paymentMethodsAria: "Opciones de pago habilitadas",
    securePayments: "Pago protegido",
  },
  legalPage: {
    legalCrumb: "Marco legal",
    tocHeading: "Índice",
    otherDocsHeading: "Documentos relacionados",
    questionsStart: "¿Tienes preguntas sobre este documento? Contáctanos en",
    questionsMiddle: "o mediante nuestro",
    questionsLink: "formulario de atención",
  },
  common: {
    skipToContent: "Ir directo al contenido",
    brandHomeAria: "Codelaris — ir al inicio",
    languageSwitchAria: "Cambiar idioma de la interfaz",
    switchToEs: "Cambiar a español",
    switchToEn: "Cambiar a inglés",
    optional: "Opcional",
    breadcrumbAria: "Ruta de exploración",
  },
  site: {
    tagline:
      "Sistemas conversacionales y agentes inteligentes impulsados por IA: desde respuestas instantáneas hasta operación autónoma de ventas y soporte multicanal.",
    metaTitleDefault:
      "Codelaris – Sistemas conversacionales y agentes inteligentes con IA",
    metaOgTitle: "Codelaris – Agentes inteligentes con IA",
  },
  header: {
    menuOpen: "Menú",
    menuClose: "Cerrar",
    menuDialogLabel: "Menú de navegación",
    mainNavLabel: "Navegación principal",
    desktopNavLabel: "Principal",
    cartLabel: "Carrito",
    cartAriaLabel: (count: number) =>
      `Ver carrito (${count} ${count === 1 ? "producto" : "productos"})`,
    tiersHeading: "Niveles",
    talkHeading: "Contacto directo",
    footerBadge: "Conversación inteligente · MX",
    nav: {
      home: "Inicio",
      catalog: "Catálogo",
      contact: "Contacto",
      cart: "Carrito",
    },
  },
  tiers: {
    esencial: {
      name: "Esencial",
      title: "Primer contacto ágil",
      description:
        "Habilita respuestas automáticas y registra conversaciones desde el primer mensaje.",
      long: "Módulos compactos diseñados para no dejar ningún mensaje sin respuesta. Son el punto de partida ideal para automatizar la atención inicial y transformar chats en oportunidades registradas.",
    },
    profesional: {
      name: "Profesional",
      title: "Filtra, asiste y convierte",
      description:
        "Agentes que evalúan prospectos, operan de forma continua y acompañan el proceso de compra.",
      long: "Agentes equipados con reglas de negocio: evalúan el interés de cada prospecto, brindan atención fuera de horario, resuelven soporte técnico y guían la compra dentro del mismo chat.",
    },
    empresarial: {
      name: "Empresarial",
      title: "Operación conversacional autónoma",
      description:
        "Redes multicanal y ecosistemas de agentes integrados como núcleo de tu comunicación.",
      long: "Infraestructura conversacional integral: múltiples agentes coordinados, presencia en varios canales y mejora continua por interacción, funcionando como la capa central de comunicación de tu organización.",
    },
  },
  products: {
    "punto-de-respuesta-rapida-automatizada": {
      name: "Punto de Respuesta Rápida Automatizada",
      short:
        "Un módulo mínimo que activa respuestas inmediatas para preguntas simples dentro de un canal digital.",
      features: [
        "5 respuestas automáticas configuradas",
        "Activador por palabras clave",
        "Flujo básico de conversación",
        "Documento de implementación",
      ],
      purpose:
        "Evita que los primeros mensajes de clientes queden sin contestación.",
    },
    "microasistente-de-informacion-comercial": {
      name: "MicroAsistente de Información Comercial",
      short:
        "Pequeño sistema conversacional enfocado en orientar a usuarios sobre productos o servicios de forma estructurada.",
      features: [
        "Flujo de preguntas y respuestas guiadas",
        "Menú conversacional inicial",
        "Textos informativos organizados por categorías",
        "Configuración lista para web o WhatsApp",
      ],
      purpose:
        "Ayuda a los clientes a entender rápidamente lo que ofrece el negocio.",
    },
    "capturador-conversacional-de-datos": {
      name: "Capturador Conversacional de Datos",
      short:
        "Un agente diseñado para transformar conversaciones en registros estructurados de clientes potenciales.",
      features: [
        "Chat estructurado de captura de información",
        "Campos personalizados (nombre, interés, contacto)",
        "Base de datos exportable",
        "Lógica de validación de respuestas",
      ],
      purpose:
       "Convierte chats en oportunidades comerciales organizadas.",
    },
    "evaluador-automatico-de-prospectos": {
      name: "Evaluador Automático de Prospectos",
      short:
        "Sistema conversacional que analiza el nivel de interés del usuario mediante preguntas estratégicas.",
      features: [
        "Flujo de preguntas de calificación",
        "Sistema de puntuación de leads",
        "Segmentación automática (alto / medio / bajo interés)",
        "Reporte de evaluación",
      ],
      purpose: "Filtra clientes antes de llegar al área de ventas.",

    },
    "asistente-conversacional-de-ventas-basico": {
      name: "Asistente Conversacional de Ventas Básico",
      short: "Agente que guía al usuario en un proceso de compra simplificado dentro de una conversación.",
      features: [
        "Flujo de venta estructurado",
        "Respuestas persuasivas básicas",
        "Manejo de preguntas frecuentes",
        "Secuencia de cierre",
      ],
      purpose: "Apoya ventas sin intervención constante de un asesor humano.",
    },
    "motor-de-atencion-automatizada-24-7": {
      name: "Motor de Atención Automatizada 24/7",
      short:"Sistema conversacional más robusto que simula atención constante al cliente con respuestas entrenadas.",      
      features: [
        "Base de conocimiento del negocio",
        "Flujo conversacional completo",
        "Respuestas por categorías",
        "Configuración multicanal básica",
      ],
      purpose: "Mantiene atención continua incluso fuera de horario laboral.",
    },
    "agente-inteligente-de-soporte-operativo": {
      name: "Agente Inteligente de Soporte Operativo",
      short:
        "Sistema diseñado para resolver dudas técnicas o de servicio sin necesidad de intervención humana directa.",
      features: [
        "Base de soluciones técnicas",
        "Flujo de diagnóstico interactivo",
        "Respuestas estructuradas por problema",
        "Manual de actualización del agente",
      ],
      purpose:"Reduce la carga del área de soporte.",    
    },
    "red-conversacional-multicanal-unificada": {
      name: "Red Conversacional Multicanal Unificada",
      short: "Sistema que conecta un mismo agente a distintos canales de comunicación manteniendo coherencia en las respuestas.",
      features: [
        "Integración con 2 a 4 canales (web, WhatsApp, redes)",
        "Base de conocimiento centralizada",
        "Flujo unificado de conversación",
        "Panel básico de control",
        ],
      purpose: "La empresa responde igual en todos los puntos de contacto.",
    },
    "sistema-de-venta-automatizada-por-conversacion-avanzada": {
      name:"Sistema de Venta Automatizada por Conversación Avanzada",
      short:
        "Agente diseñado para ejecutar procesos completos de venta sin intervención humana, incluyendo manejo de objeciones.",
      features: [
        "Embudo conversacional completo",
        "Respuestas persuasivas estructuradas",
        "Manejo de objeciones automatizado",
        "Flujo de cierre optimizado",
      ],
      purpose: "Convierte conversaciones en ventas de forma autónoma.",
    },
    "ecosistema-de-agentes-inteligentes-especializados": {
      name: "Ecosistema de Agentes Inteligentes Especializados",
      short:
        "Plataforma con múltiples agentes configurados para distintas áreas del negocio.",
      features: [
        "3 a 6 agentes especializados (ventas, soporte, información, captación)",
        "Panel de administración de agentes",
        "Base de conocimiento editable",
        "Integración con sistemas empresariales",
      ],
      purpose: "Cada área del negocio tiene su propio asistente automatizado.",
    },
    "infraestructura-autonoma-de-comunicacion-con-ia": {
      name: "Infraestructura Autónoma de Comunicación con IA",
      short:
        "Sistema completo de agentes que operan como la capa principal de comunicación digital de una empresa.",
      features: [
        "Arquitectura completa de agentes inteligentes",
        "Integración multicanal avanzada",
        "Sistema de aprendizaje por interacción",
        "Panel de control empresarial",
        "Documentación técnica de escalabilidad",
      ],
      purpose: "La empresa opera con comunicación automatizada inteligente en todos sus canales.",
    },
  },
  legal: {
    privacidad: {
      title: "Aviso de Privacidad",
      note: `${legalUpdated} Documento base; los datos del responsable serán confirmados por el comercio.`,
      sections: [
        {
          h: "Identidad del responsable",
          p: `Codelaris (en adelante, “el comercio”), con domicilio en ${site.address}, es responsable del tratamiento de tus datos personales en apego a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).`,
        },
        {
          h: "Datos que recabamos",
          p: "Solicitamos información de identificación y contacto (nombre, correo electrónico y teléfono), además de los datos fiscales requeridos para gestionar tu compra. No solicitamos datos sensibles.",
        },
        {
          h: "Finalidades",
          p: "Finalidades primarias: gestionar tus pedidos, expedir comprobantes, ofrecer soporte técnico y dar seguimiento a los servicios contratados. Finalidades secundarias: compartirte novedades comerciales sobre nuestras soluciones, a lo cual puedes oponerte en cualquier momento.",
        },
        {
          h: "Transferencias",
          p: "Tu información únicamente podrá compartirse con pasarelas de pago y proveedores de infraestructura tecnológica indispensables para completar la operación. En ningún caso comercializamos tus datos.",
        },
        {
          h: "Derechos ARCO",
          p: `Puedes ejercer tus derechos de Acceso, Rectificación, Cancelación y Oposición, o revocar tu consentimiento, enviando un correo a ${site.email}.`,
        },
        {
          h: "Cookies",
          p: "Empleamos cookies y tecnologías afines para operar el carrito de compras y analizar el uso de la plataforma. Puedes desactivarlas desde la configuración de tu navegador.",
        },
        {
          h: "Cambios",
          p: "Cualquier actualización a este aviso se dará a conocer directamente en esta página.",
        },
      ],
    },
    terminos: {
      title: "Términos y Condiciones",
      note: `${legalUpdated} Documento base; sujeto a confirmación del comercio.`,
      sections: [
        {
          h: "Objeto",
          p: "Estos Términos y Condiciones establecen las reglas para contratar los servicios de agentes inteligentes y sistemas conversacionales ofrecidos por Codelaris en este portal.",
        },
        {
          h: "Naturaleza de los servicios",
          p: "Todas las soluciones listadas corresponden a servicios digitales y no conllevan envío físico. Una vez realizada la compra, el equipo de Codelaris coordina contigo la puesta en marcha del servicio adquirido.",
        },
        {
          h: "Precios e impuestos",
          p: "Los montos se expresan en pesos mexicanos (MXN) antes de impuestos. Al momento de pagar se suma el IVA del 16% conforme a la normativa vigente.",
        },
        {
          h: "Proceso de compra y pago",
          p: "El cobro se ejecuta mediante la pasarela integrada en el sitio. Al confirmarse el pago, obtendrás tu comprobante y te contactaremos para arrancar la implementación.",
        },
        {
          h: "Entrega del servicio",
          p: "Los plazos y alcances de cada servicio se ajustan a lo indicado en su ficha técnica. Cualquier requerimiento adicional se presupuesta por separado.",
        },
        {
          h: "Propiedad intelectual",
          p: "Las configuraciones y materiales entregados quedan habilitados para uso del cliente según lo contratado. Las metodologías y herramientas propias de Codelaris continúan siendo propiedad del comercio.",
        },
        {
          h: "Responsabilidad",
          p: "Codelaris no asume responsabilidad por usos ajenos a lo pactado ni por datos imprecisos suministrados por el cliente.",
        },
        {
          h: "Ley aplicable",
          p: "Este acuerdo se rige por la legislación de los Estados Unidos Mexicanos, bajo la jurisdicción de la Ciudad de México.",
        },
      ],
    },
    reembolsos: {
      title: "Política de Reembolsos",
      note: `${legalUpdated} Documento base; sujeto a confirmación del comercio.`,
      sections: [
        {
          h: "Servicios digitales",
          p: "Al tratarse de servicios digitales cuya preparación comienza tras confirmarse el pago, las solicitudes de reembolso se revisan de acuerdo con el progreso de la implementación.",
        },
        {
          h: "Antes de iniciar",
          p: "Si pides la cancelación antes de arrancar la configuración del servicio, se devuelve el 100% del importe cubierto.",
        },
        {
          h: "Trabajo en curso",
          p: "Cuando la implementación ya esté en marcha, se reintegrará únicamente la fracción proporcional no ejecutada, deduciendo el trabajo y los recursos aplicados.",
        },
        {
          h: "Servicios entregados",
          p: "Una vez concluida y aceptada la entrega del servicio, no proceden reembolsos, salvo falla comprobable atribuible a Codelaris.",
        },
        {
          h: "Cómo solicitarlo",
          p: `Envía un mensaje a ${site.email} indicando tu número de pedido y el motivo. Te daremos respuesta en un máximo de 5 días hábiles. Toda devolución se efectúa mediante el mismo método de pago original.`,
        },
      ],
    },
  },
  orders: {
    networkError: "Error de conexión",
  },
  cart: {
    addedToast: "Añadido al carrito",
    drawerEyebrow: "Codelaris · Resumen de compra",
    drawerTitle: "Tu carrito",
    drawerDescription: "Soluciones añadidas a tu orden",
    emptyTitle: "Tu carrito está vacío por ahora.",
    emptyBody:
      "Recorre el catálogo y selecciona el nivel adecuado para tu operación actual.",
    emptyCta: "Ir al catálogo",
    removeAria: (name: string) => `Eliminar ${name}`,
    subtotal: "Subtotal",
    iva: "IVA (16%)",
    total: "Total",
    viewCart: "Revisar carrito",
    checkout: "Finalizar compra",
  },
  contactForm: {
    subjects: {
      informacion: "Detalles sobre agentes",
      cotizacion: "Propuesta para agente a la medida",
      soporte: "Seguimiento de un pedido",
      facturacion: "Datos fiscales y facturación",
      alianzas: "Colaboraciones y distribución",
      otro: "Otro motivo",
    },
    validation: {
      name: "Ingresa tu nombre.",
      email: "El correo electrónico no tiene un formato válido.",
      phone: "Ingresa un número telefónico de 10 dígitos.",
      subject: "Elige un asunto.",
      message: "Compártenos un poco más de contexto (mínimo 20 caracteres).",
      privacy: "Requerimos tu autorización para poder responderte.",
    },
    unknownAgent: "Todavía no lo defino",
    mailSubjectPrefix: "Contacto",
    toastSuccessTitle: "Mensaje recibido",
    toastSuccessDesc: "Nos pondremos en contacto contigo muy pronto.",
    toastErrorTitle: "No fue posible enviar el mensaje",
    toastErrorDesc:
      "Verifica tu conexión o escríbenos directamente a nuestro correo.",
    sent: {
      eyebrow: "Mensaje recibido",
      thanks: (firstName: string) => `Gracias, ${firstName}.`,
      bodyStart: "Recibimos tu consulta sobre",
      bodyMiddle: "Te contestaremos al correo",
      bodyEnd: "en menos de 24 horas hábiles.",
      sendAnother: "Enviar otra consulta",
      viewCatalog: "Explorar catálogo",
    },
    fields: {
      name: "Nombre completo",
      email: "Correo electrónico",
      emailPlaceholder: "tu@empresa.mx",
      phone: "Teléfono",
      phonePlaceholder: "55 1234 5678",
      company: "Empresa",
      subject: "Asunto",
      subjectPlaceholder: "¿Cómo podemos ayudarte?",
      agent: "Solución de interés",
      agentPlaceholder: "Elige una solución",
      message: "Mensaje",
      messagePlaceholder:
        "Platícanos sobre tu negocio, tus canales actuales y qué procesos deseas automatizar…",
      messageHint: (len: number) => `${len} / 20 caracteres mínimo`,
    },
    privacyPrefix: "Acepto el",
    privacyLink: "Aviso de Privacidad",
    privacySuffix:
      "y autorizo a Codelaris a contactarme mediante los datos proporcionados.",
    errorBannerStart: "Ocurrió un problema al enviar el formulario. Puedes",
    errorBannerLink: "enviarlo desde tu cliente de correo",
    errorBannerEnd: "a",
    sending: "Enviando…",
    submit: "Enviar consulta",
    sentTo: "Se envía a",
  },
  home: {
    hero: {
      eyebrow: "Sistemas inteligentes · IA conversacional",
      headlineBefore: "Agentes que dialogan, evalúan y",
      headlineHighlight: "cierran ventas",
      lead: "Desde una contestación instantánea hasta una arquitectura autónoma de comunicación. Desarrollamos agentes con IA que asisten, depuran prospectos y concretan ventas en cada canal, sin supervisión manual constante.",
      demoCaption: "Simulación en tiempo real del flujo de calificación",
      stats: [
        { k: "11", v: "Soluciones disponibles" },
        { k: "3", v: "Niveles de operación" },
      ],
    },
    chatDemo: {
      agentName: "Asistente Codelaris",
      online: "activo",
      responseLabel: "Respuesta ·",
      qualifiedLabel: "Prospecto evaluado ·",
      qualifiedHigh: "alto",
      script: [
        { from: "user", text: "Hola, ¿cuentan con opciones para WhatsApp?" },
        {
          from: "agent",
          text: "Por supuesto. Te oriento según tu volumen diario de mensajes. ¿Cuántas conversaciones recibes al día?",
        },
        {
          from: "user",
          text: "Alrededor de 200, y necesito que filtre prospectos.",
        },
        {
          from: "agent",
          text: "Excelente: el Calificador Automático de Prospectos evalúa cada contacto y lo clasifica antes de pasarlo a ventas.",
        },
      ],
    },
    capabilities: {
      channels: [
        "WhatsApp",
        "Sitio web",
        "Instagram",
        "Messenger",
        "Telegram",
        "Correo electrónico",
        "Widget integrado",
        "CRM",
      ],
      eyebrow: "Alcance de un agente Codelaris",
      title: "Una sola arquitectura conversacional, cuatro funciones clave.",
      body: "Un mismo agente cubre el recorrido completo de la charla —desde el saludo inicial hasta el cierre— sin fragmentar el proceso entre herramientas o equipos.",
      codeComment: "// operación autónoma",
      items: [
        {
          ix: "01",
          title: "Responde",
          body: "Atiende el primer mensaje al momento mediante flujos por palabras clave, evitando que cualquier cliente quede esperando.",
          tag: "respond()",
        },
        {
          ix: "02",
          title: "Registra",
          body: "Convierte cada diálogo en una ficha ordenada con nombre, interés y datos de contacto listos para exportar.",
          tag: "capture()",
        },
        {
          ix: "03",
          title: "Evalúa",
          body: "Mide la intención del prospecto con preguntas clave y lo clasifica antes de turnarlo al equipo comercial.",
          tag: "qualify()",
        },
        {
          ix: "04",
          title: "Concreta",
          body: "Acompaña el proceso de compra, resuelve objeciones y cierra operaciones de manera autónoma en web, WhatsApp y redes.",
          tag: "close()",
        },
      ],
    },
    features: {
      srHeading: "Detalle de capacidades de los agentes",
      items: [
        {
          fig: "Fig. 01",
          caption: "Arquitectura de atención permanente",
          image: "/images/media/server-violet.webp",
          eyebrow: "Servicio ininterrumpido",
          title: "Tu empresa atiende incluso fuera de horario.",
          body: "El Motor de Atención Continua mantiene diálogos entrenados con la base de conocimiento de tu negocio, organizados por tema y en múltiples canales. Ningún cliente espera al horario laboral para obtener ayuda.",
          ticks: [
            "Base de conocimiento propia",
            "Arquitectura conversacional integral",
            "Integración multicanal",
          ],
          href: "/producto/motor-de-atencion-automatizada-24-7",
          cta: "Explorar Motor de Atención 24/7",
        },
        {
          fig: "Fig. 02",
          caption: "Embudo de ventas autónomo",
          image: "/images/media/ai-brain.webp",
          eyebrow: "De la charla al cierre",
          title: "Agentes que resuelven objeciones y concretan la venta.",
          body: "El Sistema Avanzado de Venta Conversacional ejecuta todo el embudo comercial: argumentación persuasiva, gestión de objeciones y secuencia optimizada de cierre. Convierte interacciones en ventas sin intervención manual.",
          ticks: [
            "Embudo conversacional integral",
            "Gestión automatizada de objeciones",
            "Secuencia optimizada de cierre",
          ],
          href: "/producto/sistema-de-venta-automatizada-por-conversacion-avanzada",
          cta: "Explorar Sistema de Venta Avanzada",
          chip: { eyebrow: "Conversión", title: "Cierre autónomo" },
        },
      ],
    },
    tiersSection: {
      eyebrow: "Catálogo",
      titleLine1: "Tres niveles.",
      titleHighlight: "Once",
      titleLine2End: "soluciones.",
      viewAll: "Explorar catálogo completo",
      addAria: (name: string) => `Añadir ${name} al carrito`,
      viewTier: (name: string) => `Explorar nivel ${name}`,
    },
    ctaBand: {
      eyebrow: "Comienza ahora",
      title: "Tu siguiente conversación puede ser atendida por un agente.",
      body: "Selecciona el nivel que tu negocio requiere hoy y amplía capacidades conforme crezca tu operación.",
      primaryCta: "Explorar el catálogo",
      secondaryCta: "Contáctanos",
    },
  },
  shop: {
    priceSuffix: "MXN + IVA",
    qtyDefaultLabel: "Cantidad",
    qtyDecrease: "Reducir cantidad",
    qtyIncrease: "Incrementar cantidad",
    qtyAria: (name: string) => `Cantidad de ${name}`,
    addToCart: "Adquirir agente",
    inCartSuffix: "en tu carrito ·",
    hire: "Adquirir",
    hireAria: (name: string) => `Adquirir ${name}`,
    detail: "Ficha",
    detailAria: (name: string) => `Ver ficha de ${name}`,
    allTab: "Todos",
    filterAria: "Filtrar por nivel",
    showingResults: (count: number) =>
      `Mostrando ${count} ${count === 1 ? "solución" : "soluciones"}`,
    sortAria: "Ordenar catálogo",
    sortDefault: "Orden sugerido",
    sortPriceAsc: "Precio: de menor a mayor",
    sortPriceDesc: "Precio: de mayor a menor",
    sortName: "Nombre (A–Z)",
    customCard: {
      eyebrow: "Diseño a medida",
      title: "Agente a la medida",
      body: "Define el monto acordado o tu presupuesto para agregarlo al carrito junto con otros servicios.",
      cta: "Pedir cotización",
      amountLabel: "Monto (MXN + IVA)",
      amountPlaceholder: "Ej. 8500",
      amountError: "Ingresa un monto válido (mínimo $100 MXN).",
      conceptLabel: "Concepto (opcional)",
      conceptPlaceholder: "Ej. Integración con CRM",
      addCta: "Agregar al carrito",
      quoteLink: "¿Prefieres solicitar cotización?",
    },
  },
  notFound: {
    errorPrefix: "error",
    errorLabel: ": ruta inexistente",
    title: "Esta ruta no lleva a ninguna conversación.",
    body: "El enlace que buscas no se encuentra disponible o fue movido. Regresemos al punto de partida.",
    homeCta: "Volver al inicio",
    catalogCta: "Explorar catálogo",
  },
  pages: {
    contact: {
      crumb: "Contacto",
      title: "Hablemos",
      lead: "Platícanos qué procesos deseas automatizar y te orientamos para elegir el agente ideal, o diseñamos uno adaptado a tu operación.",
      formTitle: "Envíanos tu consulta",
      directEmailLabel: "Correo directo",
      writeNow: "Escribir correo",
      phoneLabel: "Teléfono",
      hoursLabel: "Horario de atención",
      hoursValue: "Lunes a viernes · 9:00 – 18:00 (CDMX)",
      hoursNote: "Por supuesto, nuestros agentes operan 24/7.",
      officeLabel: "Ubicación",
      faqHeading: "Dudas frecuentes",
      faqs: [
        {
          q: "¿En cuánto tiempo queda implementado?",
          a: "Los módulos Esencial se ponen en marcha en cuestión de días; los niveles Profesional y Empresarial dependen del alcance y canales a conectar.",
        },
        {
          q: "¿Entregan factura fiscal?",
          a: "Sí. Expedimos CFDI 4.0; únicamente captura tus datos fiscales al pagar o envíanoslos tras confirmar tu compra.",
        },
        {
          q: "¿Es posible combinar distintos agentes?",
          a: "Por supuesto. Puedes adquirir varios agentes de diferentes niveles en una sola orden y ampliar cuando tu negocio lo requiera.",
        },
      ],
    },
    tier: {
      catalogCrumb: "Catálogo",
      tierPrefix: "Nivel",
      agentsStat: "Soluciones",
      fromStat: "Desde",
      toStat: "Hasta",
      viewAll: "Ver catálogo completo",
    },
    product: {
      homeCrumb: "Inicio",
      tierScale: (index: string) => `Nivel ${index} / 03`,
      tierPrefix: (name: string) => `Nivel ${name}`,
      priceNote:
        "Precio expresado en pesos mexicanos. El IVA (16%) se suma al finalizar la compra.",
      assurances: [
        "Servicio 100% digital · sin envío físico",
        "Puesta en marcha coordinada tras el pago",
        "Facturación CFDI disponible",
      ],
      categoryLabel: "Categoría:",
      descriptionEyebrow: "Especificaciones",
      includesHeading: "Qué integra este agente",
      purposeEyebrow: "Objetivo principal",
      relatedHeading: "Soluciones relacionadas",
      viewTier: (name: string) => `Explorar nivel ${name} →`,
    },
    orderConfirmed: {
      notFoundTitle: "No localizamos este pedido.",
      notFoundBody:
        "Si realizaste tu compra hace un momento, revisa tu bandeja de entrada o contáctanos en",
      notFoundCta: "Volver al catálogo",
      eyebrow: "Orden registrada",
      thanks: (name: string) => `¡Gracias, ${name}!`,
      cardSummary: (brand: string, last4: string, email: string) =>
        `Registramos tu pago con ${brand} •••• ${last4}. Remitimos el comprobante a ${email}.`,
      orderNumberLabel: "Folio de pedido",
      dateLabel: "Fecha",
      totalLabel: "Total",
      detailHeading: "Resumen de la orden",
      subtotal: "Subtotal",
      iva: "IVA (16%)",
      total: "Total",
      customerHeading: "Datos del cliente",
      billingHeading: "Datos fiscales",
      noInvoice: "No se requirió factura.",
      nextStepsHeading: "Próximos pasos",
      nextSteps: [
        {
          t: "Comprobante por correo",
          d: "Te llegará el detalle de tu orden y, en su caso, tu factura CFDI.",
        },
        {
          t: "Sesión de inicio",
          d: "Nuestro equipo se comunicará en menos de 24 h hábiles para arrancar la configuración.",
        },
        {
          t: "Puesta en producción",
          d: "Entrenamos, validamos y desplegamos tu agente en los canales definidos.",
        },
      ],
      questions: "¿Tienes preguntas sobre tu orden?",
      mailSubject: (id: string) => `Pedido ${id}`,
      keepExploring: "Explorar más soluciones",
      goHome: "Volver al inicio",
    },
    catalog: {
      crumb: "Catálogo",
      title: "Catálogo de soluciones",
      lead: "Once agentes inteligentes que van desde la respuesta instantánea hasta la arquitectura autónoma. Precios expresados en MXN + IVA.",
    },
    cart: {
      crumb: "Carrito",
      title: "Carrito",
      lead: (count: number) =>
        `${count} ${count === 1 ? "solución lista" : "soluciones listas"} para adquirir. Verifica las cantidades antes de continuar.`,
      emptyTitle: "Tu carrito está vacío.",
      emptyBody:
        "Selecciona una solución del catálogo para iniciar. Puedes combinar distintos niveles en una misma orden.",
      emptyCta: "Explorar el catálogo",
      colAgent: "Solución",
      colQty: "Cantidad",
      colAmount: "Importe",
      eachSuffix: "c/u",
      removeAria: (name: string) => `Eliminar ${name}`,
      removeLabel: "Eliminar",
      continueShopping: "Seguir explorando",
      clearCart: "Vaciar carrito",
      summaryHeading: "Resumen de la orden",
      subtotal: "Subtotal",
      iva: "IVA (16%)",
      delivery: "Entrega",
      deliveryValue: "Digital · sin costo",
      total: "Total",
      proceedCta: "Continuar al pago",
      secureBadge: "Pago protegido · MXN",
    },
    checkout: {
      cartCrumb: "Carrito",
      payCrumb: "Pago",
      title: "Finalizar compra",
      lead: "Ingresa tus datos para poner en marcha tus agentes. Montos en MXN; el IVA del 16% ya se contempla en el total.",
      steps: ["Carrito", "Datos y pago", "Confirmación"],
      emptyTitle: "Aún no hay productos por pagar.",
      emptyBody:
        "Añade al menos una solución a tu carrito para poder continuar con el pago.",
      emptyCta: "Ir al catálogo",
      validationToastTitle: "Verifica los campos señalados",
      validationToastDesc: (count: number) =>
        `${count} ${count === 1 ? "campo requiere" : "campos requieren"} revisión.`,
      validation: {
        firstName: "Ingresa tu nombre.",
        lastName: "Ingresa tus apellidos.",
        email: "El correo electrónico no tiene un formato válido.",
        phone: "Ingresa un teléfono de 10 dígitos.",
        address: "Ingresa tu calle y número.",
        state: "Elige un estado.",
        city: "Ingresa tu ciudad.",
        zip: "El código postal debe tener 5 dígitos.",
        rfc: "El RFC no es válido (12 o 13 caracteres).",
        legalName: "Ingresa la razón social.",
        taxRegime: "Elige el régimen fiscal.",
        cfdiUse: "Elige el uso de CFDI.",
        taxZip: "El C.P. fiscal debe tener 5 dígitos.",
        cardNumber: "El número de tarjeta no es válido.",
        cardName: "Ingresa el nombre tal como figura en la tarjeta.",
        cardExp: "La fecha de vencimiento no es válida (MM/AA).",
        cardCvv: (len: number) => `El CVV debe tener ${len} dígitos.`,
        terms: "Es necesario aceptar los términos para seguir.",
      },
      paymentErrors: {
        declined:
          "El pago fue rechazado por el banco. Verifica tus datos o intenta con otra tarjeta.",
        gatewayError:
          "No pudimos comunicarnos con la pasarela de pagos. Intenta de nuevo en unos momentos.",
        generic: "Ocurrió un problema al procesar tu pago. Inténtalo de nuevo.",
      },
      sections: {
        contact: {
          step: "01",
          title: "Datos de contacto",
          desc: "Por este medio recibirás tu confirmación y coordinaremos el arranque.",
        },
        billing: {
          step: "02",
          title: "Facturación",
          desc: "Domicilio de facturación e información fiscal para CFDI 4.0, en caso de requerirlo.",
        },
        payment: {
          step: "03",
          title: "Método de pago",
          desc: "Operación protegida y procesada en pesos mexicanos (MXN).",
        },
        notes: {
          step: "04",
          title: "Indicaciones adicionales",
          desc: "Opcional: compártenos detalles de tu operación para agilizar la puesta en marcha.",
        },
      },
      fields: {
        firstName: "Nombre",
        lastName: "Apellidos",
        email: "Correo electrónico",
        emailPlaceholder: "tu@empresa.mx",
        phone: "Teléfono",
        phonePlaceholder: "55 1234 5678",
        company: "Empresa",
        address: "Calle y número",
        addressPlaceholder: "Av. Reforma 222, Int. 4",
        state: "Estado",
        statePlaceholder: "Elige una opción",
        city: "Ciudad",
        zip: "Código postal",
        requireInvoice: "Solicitar factura (CFDI 4.0)",
        requireInvoiceDesc:
          "Se expide conforme a tu Constancia de Situación Fiscal.",
        rfc: "RFC",
        legalName: "Razón social",
        taxRegime: "Régimen fiscal",
        taxRegimePlaceholder: "Elige tu régimen",
        cfdiUse: "Uso de CFDI",
        cfdiUsePlaceholder: "Elige una opción",
        taxZip: "C.P. fiscal",
        cardOption: "Tarjeta de crédito o débito",
        cardNumber: "Número de tarjeta",
        cardName: "Titular de la tarjeta",
        cardExp: "Vencimiento",
        cardCvv: "CVV",
        notesLabel: "Notas",
        notesPlaceholder:
          "Canal principal (WhatsApp, web, redes), volumen estimado de mensajes, horario de atención…",
      },
      regimenes: [
        "601 · General de Ley Personas Morales",
        "603 · Personas Morales con Fines no Lucrativos",
        "605 · Sueldos y Salarios",
        "606 · Arrendamiento",
        "612 · Personas Físicas con Actividades Empresariales y Profesionales",
        "621 · Incorporación Fiscal",
        "626 · Régimen Simplificado de Confianza",
      ],
      usosCfdi: [
        "G03 · Gastos en general",
        "G01 · Adquisición de mercancías",
        "I04 · Equipo de cómputo y accesorios",
        "S01 · Sin efectos fiscales",
      ],
      summary: {
        headerCount: (count: number) =>
          `Tu orden · ${count} ${count === 1 ? "solución" : "soluciones"}`,
        edit: "Modificar",
        subtotal: "Subtotal",
        iva: "IVA (16%)",
        totalLabel: "Total MXN",
        termsStart: "He leído y acepto los",
        termsLink: "Términos y Condiciones",
        termsMiddle1: ", el",
        privacyLink: "Aviso de Privacidad",
        termsMiddle2: "y la",
        refundsLink: "Política de Reembolsos",
        payAmount: (amount: string) => `Pagar ${amount}`,
        tlsBadge: "Cifrado TLS · Información protegida",
        demoNote:
          "Pasarela en modo demostrativo: no se efectúa ningún cobro real. Registraremos tu orden y te contactaremos para validar el pago.",
        backToCart: "Regresar al carrito",
      },
      processing: {
        title: "Procesando tu orden…",
        subtitle: "Por favor no cierres esta pestaña",
      },
    },
  },
};