"use server";

import { sendContactEmails } from "@/lib/email";

export interface ContactActionInput {
  nombre: string;
  email: string;
  telefono?: string;
  empresa?: string;
  asuntoLabel: string;
  agenteLabel?: string;
  mensaje: string;
  locale: "es" | "en";
}

export async function submitContactForm(
  input: ContactActionInput,
): Promise<{ ok: boolean; error?: string }> {
  try {
    await sendContactEmails({
      nombre: input.nombre.trim(),
      email: input.email.trim(),
      telefono: input.telefono?.trim() || undefined,
      empresa: input.empresa?.trim() || undefined,
      asuntoLabel: input.asuntoLabel,
      agenteLabel: input.agenteLabel || undefined,
      mensaje: input.mensaje.trim(),
      locale: input.locale,
    });
    return { ok: true };
  } catch (err) {
    console.error("[Contact] Error enviando correo:", err);
    return { ok: false, error: "EMAIL_ERROR" };
  }
}