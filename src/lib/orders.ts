import { site } from "@/lib/site";

export interface StoredOrderLine {
  slug: string;
  name: string;
  qty: number;
  price: number;
  lineTotal: number;
}

export interface StoredOrder {
  id: string;
  date: string;
  customer: {
    nombre: string;
    apellidos: string;
    email: string;
    telefono: string;
    empresa?: string;
    estado: string;
    ciudad: string;
    cp: string;
  };
  invoice?: {
    rfc: string;
    razonSocial: string;
    regimen: string;
    usoCfdi: string;
    cpFiscal: string;
  };
  payment: { method: "card"; brand?: string; last4?: string };
  lines: StoredOrderLine[];
  subtotal: number;
  iva: number;
  total: number;
  notes?: string;
}

const ORDERS_KEY = "codelaris-orders-v1";

export function makeOrderId() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.floor(Math.random() * 9000 + 1000);
  return `CDL-${ymd}-${rand}`;
}

export function saveOrder(order: StoredOrder) {
  try {
    const all = JSON.parse(window.localStorage.getItem(ORDERS_KEY) || "[]") as StoredOrder[];
    all.unshift(order);
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(all.slice(0, 20)));
  } catch {
    // ignore storage errors
  }
}

export function getOrder(id?: string | null): StoredOrder | null {
  try {
    const all = JSON.parse(window.localStorage.getItem(ORDERS_KEY) || "[]") as StoredOrder[];
    if (!id) return all[0] ?? null;
    return all.find((o) => o.id === id) ?? null;
  } catch {
    return null;
  }
}

/**
 * Sends a submission to the shop inbox (atencion@codelaris.com.mx) via FormSubmit.
 * The first submission triggers a one-time activation email to the inbox owner.
 */
export async function sendToInbox(
  subject: string,
  fields: Record<string, string>,
): Promise<{ ok: boolean; message?: string }> {
  try {
    const res = await fetch(site.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: subject,
        _template: "table",
        _captcha: "false",
        ...fields,
      }),
    });
    if (!res.ok) return { ok: false, message: `HTTP ${res.status}` };
    const data = (await res.json().catch(() => ({}))) as {
      success?: string | boolean;
      message?: string;
    };
    if (String(data.success) === "false") {
      // Typically "This form needs Activation" on the very first submission.
      console.warn("[Codelaris] FormSubmit:", data.message);
      return { ok: true, message: data.message };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : "Error de red" };
  }
}
