export const site = {
  name: "Codelaris",
  domain: "codelaris.com.mx",
  url: "https://codelaris.com.mx",
  email: "atencion@codelaris.com.mx",
  phone: "+52 55 0000 0000",
  phoneHref: "tel:+525500000000",
  address:
    "Av. Paseo de la Reforma 250, Piso 9, Col. Juárez, 06600, Ciudad de México",
  tagline:
    "Agentes inteligentes y sistemas conversacionales con IA. De la respuesta inmediata al agente autónomo de venta y soporte multicanal.",
  ivaRate: 0.16,
  // FormSubmit forwards submissions to the inbox below (no backend required).
  formEndpoint: "https://formsubmit.co/ajax/atencion@codelaris.com.mx",
  // Set to false once a real payment gateway (Stripe, Mercado Pago, Openpay…) is connected.
  paymentsDemo: true,
};

export function formatMXN(value: number, cents = false) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  }).format(value);
}
