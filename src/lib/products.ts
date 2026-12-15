export type TierSlug = "esencial" | "profesional" | "empresarial";

export interface Tier {
  slug: TierSlug;
  name: string;
  index: string;
  title: string;
  description: string;
  long: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  tier: TierSlug;
  price: number;
  short: string;
  features: string[];
  purpose: string;
  image: string;
}

export const tiers: Tier[] = [
  {
    slug: "esencial",
    name: "Esencial",
    index: "01",
    title: "Primer contacto sin fricción",
    description:
      "Activa respuestas y captura conversaciones desde el primer mensaje.",
    long: "Módulos compactos para que ningún mensaje quede sin respuesta. Ideales para empezar a automatizar el primer contacto con tus clientes y convertir chats en registros útiles.",
  },
  {
    slug: "profesional",
    name: "Profesional",
    index: "02",
    title: "Califica, atiende y vende",
    description:
      "Agentes que filtran prospectos, sostienen la atención y guían la compra.",
    long: "Agentes con lógica de negocio: califican prospectos, atienden fuera de horario, resuelven soporte técnico y guían la compra dentro de la conversación.",
  },
  {
    slug: "empresarial",
    name: "Empresarial",
    index: "03",
    title: "Comunicación autónoma",
    description:
      "Redes multicanal y ecosistemas de agentes como capa principal de tu operación.",
    long: "Infraestructura conversacional completa: múltiples agentes, múltiples canales y aprendizaje por interacción, operando como la capa principal de comunicación de tu empresa.",
  },
];

const img = (slug: string) => `/images/products/${slug}.jpg`;

export const products: Product[] = [
  {
    id: 11,
    slug: "punto-de-respuesta-rapida-automatizada",
    name: "Punto de Respuesta Rápida Automatizada",
    tier: "esencial",
    price: 300,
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
    image: img("punto-de-respuesta-rapida-automatizada"),
  },
  {
    id: 12,
    slug: "microasistente-de-informacion-comercial",
    name: "MicroAsistente de Información Comercial",
    tier: "esencial",
    price: 980,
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
    image: img("microasistente-de-informacion-comercial"),
  },
  {
    id: 13,
    slug: "capturador-conversacional-de-datos",
    name: "Capturador Conversacional de Datos",
    tier: "esencial",
    price: 1850,
    short:
      "Un agente diseñado para transformar conversaciones en registros estructurados de clientes potenciales.",
    features: [
      "Chat estructurado de captura de información",
      "Campos personalizados (nombre, interés, contacto)",
      "Base de datos exportable",
      "Lógica de validación de respuestas",
    ],
    purpose: "Convierte chats en oportunidades comerciales organizadas.",
    image: img("capturador-conversacional-de-datos"),
  },
  {
    id: 14,
    slug: "evaluador-automatico-de-prospectos",
    name: "Evaluador Automático de Prospectos",
    tier: "profesional",
    price: 3600,
    short:
      "Sistema conversacional que analiza el nivel de interés del usuario mediante preguntas estratégicas.",
    features: [
      "Flujo de preguntas de calificación",
      "Sistema de puntuación de leads",
      "Segmentación automática (alto / medio / bajo interés)",
      "Reporte de evaluación",
    ],
    purpose: "Filtra clientes antes de llegar al área de ventas.",
    image: img("evaluador-automatico-de-prospectos"),
  },
  {
    id: 15,
    slug: "asistente-conversacional-de-ventas-basico",
    name: "Asistente Conversacional de Ventas Básico",
    tier: "profesional",
    price: 6900,
    short:
      "Agente que guía al usuario en un proceso de compra simplificado dentro de una conversación.",
    features: [
      "Flujo de venta estructurado",
      "Respuestas persuasivas básicas",
      "Manejo de preguntas frecuentes",
      "Secuencia de cierre",
    ],
    purpose: "Apoya ventas sin intervención constante de un asesor humano.",
    image: img("asistente-conversacional-de-ventas-basico"),
  },
  {
    id: 16,
    slug: "motor-de-atencion-automatizada-24-7",
    name: "Motor de Atención Automatizada 24/7",
    tier: "profesional",
    price: 11750,
    short:
      "Sistema conversacional más robusto que simula atención constante al cliente con respuestas entrenadas.",
    features: [
      "Base de conocimiento del negocio",
      "Flujo conversacional completo",
      "Respuestas por categorías",
      "Configuración multicanal básica",
    ],
    purpose: "Mantiene atención continua incluso fuera de horario laboral.",
    image: img("motor-de-atencion-automatizada-24-7"),
  },
  {
    id: 17,
    slug: "agente-inteligente-de-soporte-operativo",
    name: "Agente Inteligente de Soporte Operativo",
    tier: "profesional",
    price: 18400,
    short:
      "Sistema diseñado para resolver dudas técnicas o de servicio sin necesidad de intervención humana directa.",
    features: [
      "Base de soluciones técnicas",
      "Flujo de diagnóstico interactivo",
      "Respuestas estructuradas por problema",
      "Manual de actualización del agente",
    ],
    purpose: "Reduce la carga del área de soporte.",
    image: img("agente-inteligente-de-soporte-operativo"),
  },
  {
    id: 18,
    slug: "red-conversacional-multicanal-unificada",
    name: "Red Conversacional Multicanal Unificada",
    tier: "empresarial",
    price: 27900,
    short:
      "Sistema que conecta un mismo agente a distintos canales de comunicación manteniendo coherencia en las respuestas.",
    features: [
      "Integración con 2 a 4 canales (web, WhatsApp, redes)",
      "Base de conocimiento centralizada",
      "Flujo unificado de conversación",
      "Panel básico de control",
    ],
    purpose: "La empresa responde igual en todos los puntos de contacto.",
    image: img("red-conversacional-multicanal-unificada"),
  },
  {
    id: 19,
    slug: "sistema-de-venta-automatizada-por-conversacion-avanzada",
    name: "Sistema de Venta Automatizada por Conversación Avanzada",
    tier: "empresarial",
    price: 41500,
    short:
      "Agente diseñado para ejecutar procesos completos de venta sin intervención humana, incluyendo manejo de objeciones.",
    features: [
      "Embudo conversacional completo",
      "Respuestas persuasivas estructuradas",
      "Manejo de objeciones automatizado",
      "Flujo de cierre optimizado",
    ],
    purpose: "Convierte conversaciones en ventas de forma autónoma.",
    image: img("sistema-de-venta-automatizada-por-conversacion-avanzada"),
  },
  {
    id: 20,
    slug: "ecosistema-de-agentes-inteligentes-especializados",
    name: "Ecosistema de Agentes Inteligentes Especializados",
    tier: "empresarial",
    price: 58700,
    short:
      "Plataforma con múltiples agentes configurados para distintas áreas del negocio.",
    features: [
      "3 a 6 agentes especializados (ventas, soporte, información, captación)",
      "Panel de administración de agentes",
      "Base de conocimiento editable",
      "Integración con sistemas empresariales",
    ],
    purpose: "Cada área del negocio tiene su propio asistente automatizado.",
    image: img("ecosistema-de-agentes-inteligentes-especializados"),
  },
  {
    id: 21,
    slug: "infraestructura-autonoma-de-comunicacion-con-ia",
    name: "Infraestructura Autónoma de Comunicación con IA",
    tier: "empresarial",
    price: 60000,
    short:
      "Sistema completo de agentes que operan como la capa principal de comunicación digital de una empresa.",
    features: [
      "Arquitectura completa de agentes inteligentes",
      "Integración multicanal avanzada",
      "Sistema de aprendizaje por interacción",
      "Panel de control empresarial",
      "Documentación técnica de escalabilidad",
    ],
    purpose:
      "La empresa opera con comunicación automatizada inteligente en todos sus canales.",
    image: img("infraestructura-autonoma-de-comunicacion-con-ia"),
  },
];

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);

export const getTier = (slug: string) => tiers.find((t) => t.slug === slug);

export const productsByTier = (slug: TierSlug) =>
  products.filter((p) => p.tier === slug);
