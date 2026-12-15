import { site } from "@/lib/site";

export interface LegalDoc {
  slug: string;
  title: string;
  note: string;
  sections: { h: string; p: string }[];
}

const updated = "Última actualización: 14/12/2026.";

export const legalDocs: Record<string, LegalDoc> = {
  privacidad: {
    slug: "aviso-de-privacidad",
    title: "Aviso de Privacidad",
    note: `${updated} Documento base; los datos del responsable serán confirmados por el comercio.`,
    sections: [
      {
        h: "Identidad del responsable",
        p: `Codelaris (en adelante, “el comercio”), con domicilio en ${site.address}, es responsable del tratamiento de tus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).`,
      },
      {
        h: "Datos que recabamos",
        p: "Recabamos datos de identificación y contacto (nombre, correo electrónico, teléfono) y datos de facturación necesarios para procesar tu compra de servicios. No recabamos datos sensibles.",
      },
      {
        h: "Finalidades",
        p: "Finalidades primarias: procesar tus pedidos, emitir comprobantes, brindar soporte y dar seguimiento a la prestación de los servicios contratados. Finalidades secundarias: enviarte información comercial sobre nuestros servicios, a las que puedes oponerte en cualquier momento.",
      },
      {
        h: "Transferencias",
        p: "Tus datos podrán compartirse con proveedores de pago y de infraestructura tecnológica estrictamente para ejecutar la transacción. No vendemos tus datos a terceros.",
      },
      {
        h: "Derechos ARCO",
        p: `Puedes ejercer tus derechos de Acceso, Rectificación, Cancelación y Oposición, así como revocar tu consentimiento, escribiendo a ${site.email}.`,
      },
      {
        h: "Cookies",
        p: "Utilizamos cookies y tecnologías similares para el funcionamiento del carrito y para medir el uso del sitio. Puedes deshabilitarlas desde tu navegador.",
      },
      {
        h: "Cambios",
        p: "Cualquier modificación a este aviso se publicará en esta misma página.",
      },
    ],
  },
  terminos: {
    slug: "terminos-y-condiciones",
    title: "Términos y Condiciones",
    note: `${updated} Documento base; sujeto a confirmación del comercio.`,
    sections: [
      {
        h: "Objeto",
        p: "Estos Términos y Condiciones regulan la contratación de los servicios de agentes inteligentes y sistemas conversacionales ofrecidos por Codelaris a través de este sitio.",
      },
      {
        h: "Naturaleza de los servicios",
        p: "Todos los productos publicados son servicios digitales. No implican el envío de bienes físicos. Tras la compra, el equipo de Codelaris coordina contigo la implementación del servicio contratado.",
      },
      {
        h: "Precios e impuestos",
        p: "Los precios se muestran en pesos mexicanos (MXN) y son netos. Al finalizar la compra se agrega el IVA del 16% conforme a la legislación vigente.",
      },
      {
        h: "Proceso de compra y pago",
        p: "El pago se procesa a través de la pasarela habilitada en el sitio. Una vez confirmado el pago, recibirás un comprobante y nos pondremos en contacto para iniciar la entrega del servicio.",
      },
      {
        h: "Entrega del servicio",
        p: "Los tiempos y entregables de cada servicio corresponden a lo descrito en su ficha. Cualquier alcance adicional se cotiza por separado.",
      },
      {
        h: "Propiedad intelectual",
        p: "Las configuraciones y materiales entregados al cliente son para su uso conforme a lo contratado. Las metodologías y herramientas propias de Codelaris permanecen como propiedad del comercio.",
      },
      {
        h: "Responsabilidad",
        p: "Codelaris no será responsable por usos del servicio distintos a los acordados ni por información incorrecta proporcionada por el cliente.",
      },
      {
        h: "Ley aplicable",
        p: "Estos términos se rigen por las leyes de los Estados Unidos Mexicanos, con jurisdicción en la Ciudad de México.",
      },
    ],
  },
  reembolsos: {
    slug: "politica-de-reembolsos",
    title: "Política de Reembolsos",
    note: `${updated} Documento base; sujeto a confirmación del comercio.`,
    sections: [
      {
        h: "Servicios digitales",
        p: "Por tratarse de servicios digitales que inician su preparación tras la confirmación del pago, los reembolsos se evalúan según el avance de la implementación.",
      },
      {
        h: "Antes de iniciar",
        p: "Si solicitas la cancelación antes de que comience la configuración del servicio, se reembolsará el 100% del monto pagado.",
      },
      {
        h: "Trabajo en curso",
        p: "Si la implementación ya inició, se reembolsará la parte proporcional no ejecutada, descontando el trabajo y los recursos ya invertidos.",
      },
      {
        h: "Servicios entregados",
        p: "Una vez entregado y aceptado el servicio, no aplican reembolsos, salvo defecto comprobable imputable a Codelaris.",
      },
      {
        h: "Cómo solicitarlo",
        p: `Escribe a ${site.email} con tu número de pedido y el motivo. Responderemos en un plazo máximo de 5 días hábiles. Los reembolsos se realizan por el mismo medio de pago.`,
      },
    ],
  },
};
