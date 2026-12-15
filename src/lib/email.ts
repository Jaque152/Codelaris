import { Resend } from "resend";
import type { StoredOrder } from "@/lib/orders";
import { formatMXN, site } from "@/lib/site";

const resend = new Resend(process.env.RESEND_API_KEY);

const ADMIN_EMAIL = "atencion@codelaris.com.mx";
const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || `Codelaris <${ADMIN_EMAIL}>`;

function esc(value?: string | null): string {
  return (value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function wrapCodelarisShell(opts: {
  lang: "es" | "en";
  eyebrow: string;
  heading: string;
  introHtml: string;
  bodyHtml: string;
}) {
  return `<!DOCTYPE html>
<html lang="${opts.lang}">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /></head>
<body style="margin:0;padding:0;background-color:#f2ede3;color:#14130f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f2ede3;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#f8f5ef;border:1px solid #14130f;">
          <tr>
            <td style="background-color:#0f2b22;padding:28px 32px;border-bottom:4px solid #ff5a1f;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#c8f169;">
                      ${esc(opts.eyebrow)}
                    </span>
                    <h1 style="margin:8px 0 0;font-size:26px;line-height:1.15;font-weight:800;color:#f2ede3;">
                      ${esc(opts.heading)}
                    </h1>
                  </td>
                  <td align="right" valign="top">
                    <span style="display:inline-block;width:28px;height:28px;border-radius:999px;background-color:#ff5a1f;"></span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px 0;font-size:15px;line-height:1.6;color:#14130f;">
              ${opts.introHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:24px 32px 32px;">
              ${opts.bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="background-color:#e8e1d3;padding:20px 32px;border-top:1px solid #14130f;font-size:12px;line-height:1.5;color:#6b675c;">
              <strong style="color:#14130f;">${esc(site.name)}</strong> · ${esc(site.address)}<br />
              ${esc(ADMIN_EMAIL)} · <a href="${esc(site.url)}" style="color:#14130f;">${esc(site.domain)}</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendOrderConfirmationEmails({
  order,
  locale = "es",
}: {
  order: StoredOrder;
  locale?: "es" | "en";
}) {
  const isEn = locale === "en";
  const itemsRows = order.lines
    .map(
      (l) => `
      <tr>
        <td style="padding:12px 0;border-bottom:1px solid #e8e1d3;font-size:14px;color:#14130f;">
          <strong>${esc(l.name)}</strong><br/>
          <span style="font-size:12px;color:#6b675c;">${isEn ? "Qty" : "Cantidad"}: ${l.qty}</span>
        </td>
        <td style="padding:12px 0;border-bottom:1px solid #e8e1d3;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;color:#14130f;white-space:nowrap;">
          ${formatMXN(l.lineTotal, true)}
        </td>
      </tr>`,
    )
    .join("");

  const totalsTable = `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:24px;border-collapse:collapse;">
      <thead>
        <tr>
          <th align="left" style="padding-bottom:8px;border-bottom:1px solid #14130f;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#6b675c;">
            ${isEn ? "Solution" : "Solución"}
          </th>
          <th align="right" style="padding-bottom:8px;border-bottom:1px solid #14130f;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#6b675c;">
            ${isEn ? "Amount" : "Importe"}
          </th>
        </tr>
      </thead>
      <tbody>${itemsRows}</tbody>
      <tfoot>
        <tr>
          <td style="padding-top:14px;font-size:13px;color:#6b675c;">Subtotal</td>
          <td style="padding-top:14px;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;color:#6b675c;">${formatMXN(order.subtotal, true)}</td>
        </tr>
        <tr>
          <td style="padding-top:6px;font-size:13px;color:#6b675c;">${isEn ? "VAT (16%)" : "IVA (16%)"}</td>
          <td style="padding-top:6px;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;color:#6b675c;">${formatMXN(order.iva, true)}</td>
        </tr>
        <tr>
          <td style="padding-top:12px;border-top:1px dashed #14130f;font-size:16px;font-weight:700;color:#14130f;">Total MXN</td>
          <td style="padding-top:12px;border-top:1px dashed #14130f;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:18px;font-weight:800;color:#14130f;">${formatMXN(order.total, true)}</td>
        </tr>
      </tfoot>
    </table>`;

  const customerHtml = wrapCodelarisShell({
    lang: locale,
    eyebrow: isEn ? "Codelaris · Order Confirmed" : "Codelaris · Pedido Confirmado",
    heading: isEn
      ? `Thank you, ${order.customer.nombre}!`
      : `¡Gracias, ${order.customer.nombre}!`,
    introHtml: `
      <p style="margin:0 0 12px;">
        ${
          isEn
            ? `Your payment with <strong>${esc(order.payment.brand)} •••• ${esc(order.payment.last4)}</strong> was approved.`
            : `Tu pago con <strong>${esc(order.payment.brand)} •••• ${esc(order.payment.last4)}</strong> fue aprobado exitosamente.`
        }
      </p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f2ede3;border:1px solid #14130f;padding:14px 16px;">
        <tr>
          <td style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#6b675c;">
            ${isEn ? "Order ID" : "Folio de pedido"}<br/>
            <strong style="font-size:14px;color:#14130f;">${esc(order.id)}</strong>
          </td>
          <td align="right" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#6b675c;">
            ${isEn ? "Total" : "Total"}<br/>
            <strong style="font-size:14px;color:#ff5a1f;">${formatMXN(order.total, true)}</strong>
          </td>
        </tr>
      </table>`,
    bodyHtml: `
      ${totalsTable}
      <div style="margin-top:26px;padding:16px 18px;border-left:3px solid #ff5a1f;background-color:#f2ede3;font-size:14px;line-height:1.55;">
        <strong style="display:block;margin-bottom:4px;color:#14130f;">
          ${isEn ? "Next steps" : "Próximos pasos"}
        </strong>
        ${
          isEn
            ? "Our team will reach out within 24 business hours to schedule your kickoff session and deploy your agents."
            : "Nuestro equipo se pondrá en contacto contigo en menos de 24 horas hábiles para agendar la sesión de inicio y desplegar tus agentes."
        }
      </div>`,
  });

  const adminHtml = wrapCodelarisShell({
    lang: "es",
    eyebrow: "Codelaris · Nueva Compra Aprobada",
    heading: `Pedido ${order.id} · ${formatMXN(order.total, true)}`,
    introHtml: `
      <p style="margin:0 0 12px;">
        Se aprobó un nuevo pago en línea mediante <strong>${esc(order.payment.brand)} •••• ${esc(order.payment.last4)}</strong>.
      </p>`,
    bodyHtml: `
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f2ede3;border:1px solid #14130f;padding:14px 16px;font-size:13.5px;line-height:1.6;">
        <tr><td>
          <strong>Cliente:</strong> ${esc(order.customer.nombre)} ${esc(order.customer.apellidos)}<br/>
          <strong>Correo:</strong> ${esc(order.customer.email)}<br/>
          <strong>Teléfono:</strong> ${esc(order.customer.telefono)}<br/>
          <strong>Empresa:</strong> ${esc(order.customer.empresa || "—")}<br/>
          <strong>Ubicación:</strong> ${esc(order.customer.ciudad)}, ${esc(order.customer.estado)} ${esc(order.customer.cp)}<br/>
          <strong>Factura (CFDI):</strong> ${
            order.invoice
              ? `${esc(order.invoice.rfc)} · ${esc(order.invoice.razonSocial)} · ${esc(order.invoice.regimen)} · ${esc(order.invoice.usoCfdi)} · CP ${esc(order.invoice.cpFiscal)}`
              : "No requiere"
          }<br/>
          <strong>Notas:</strong> ${esc(order.notes || "—")}
        </td></tr>
      </table>
      ${totalsTable}`,
  });

  await Promise.allSettled([
    resend.emails.send({
      from: FROM_EMAIL,
      to: [order.customer.email],
      replyTo: ADMIN_EMAIL,
      subject: isEn
        ? `Order confirmed ${order.id} · Codelaris`
        : `Confirmación de pedido ${order.id} · Codelaris`,
      html: customerHtml,
    }),
    resend.emails.send({
      from: FROM_EMAIL,
      to: [ADMIN_EMAIL],
      replyTo: order.customer.email,
      subject: `[Venta] Nuevo pedido ${order.id} · ${formatMXN(order.total, true)}`,
      html: adminHtml,
    }),
  ]);
}

export async function sendContactEmails(input: {
  nombre: string;
  email: string;
  telefono?: string;
  empresa?: string;
  asuntoLabel: string;
  agenteLabel?: string;
  mensaje: string;
  locale?: "es" | "en";
}) {
  const locale = input.locale ?? "es";
  const isEn = locale === "en";
  const firstName = input.nombre.trim().split(/\s+/)[0] || input.nombre;

  const adminHtml = wrapCodelarisShell({
    lang: "es",
    eyebrow: "Codelaris · Formulario de Contacto",
    heading: `Consulta: ${input.asuntoLabel}`,
    introHtml: `<p style="margin:0;">Has recibido un nuevo mensaje desde el sitio web.</p>`,
    bodyHtml: `
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f2ede3;border:1px solid #14130f;padding:16px;font-size:14px;line-height:1.65;">
        <tr><td>
          <strong>Nombre:</strong> ${esc(input.nombre)}<br/>
          <strong>Correo:</strong> ${esc(input.email)}<br/>
          <strong>Teléfono:</strong> ${esc(input.telefono || "—")}<br/>
          <strong>Empresa:</strong> ${esc(input.empresa || "—")}<br/>
          <strong>Asunto:</strong> ${esc(input.asuntoLabel)}<br/>
          <strong>Solución de interés:</strong> ${esc(input.agenteLabel || "—")}
        </td></tr>
      </table>
      <div style="margin-top:18px;padding:16px;border-left:3px solid #ff5a1f;background-color:#f2ede3;font-size:14px;line-height:1.6;white-space:pre-wrap;">${esc(input.mensaje)}</div>`,
  });

  const customerHtml = wrapCodelarisShell({
    lang: locale,
    eyebrow: isEn ? "Codelaris · Inquiry Received" : "Codelaris · Consulta Recibida",
    heading: isEn ? `Thank you, ${firstName}.` : `Gracias, ${firstName}.`,
    introHtml: `
      <p style="margin:0;">
        ${
          isEn
            ? `We received your inquiry regarding <strong>${esc(input.asuntoLabel)}</strong>. Our team will reply within 24 business hours.`
            : `Recibimos tu consulta sobre <strong>${esc(input.asuntoLabel)}</strong>. Nuestro equipo te responderá en menos de 24 horas hábiles.`
        }
      </p>`,
    bodyHtml: `
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f2ede3;border:1px solid #14130f;padding:16px;font-size:13.5px;line-height:1.6;">
        <tr><td>
          <strong>${isEn ? "Subject" : "Asunto"}:</strong> ${esc(input.asuntoLabel)}<br/>
          ${
            input.agenteLabel
              ? `<strong>${isEn ? "Solution" : "Solución"}:</strong> ${esc(input.agenteLabel)}<br/>`
              : ""
          }
          <strong>${isEn ? "Message" : "Mensaje"}:</strong><br/>
          <span style="white-space:pre-wrap;color:#6b675c;">${esc(input.mensaje)}</span>
        </td></tr>
      </table>`,
  });

  const [adminResult, customerResult] = await Promise.all([
    resend.emails.send({
      from: FROM_EMAIL,
      to: [ADMIN_EMAIL],
      replyTo: input.email,
      subject: `[Contacto] ${input.asuntoLabel} · ${input.nombre}`,
      html: adminHtml,
    }),
    resend.emails.send({
      from: FROM_EMAIL,
      to: [input.email],
      replyTo: ADMIN_EMAIL,
      subject: isEn
        ? `We received your message · Codelaris`
        : `Recibimos tu consulta · Codelaris`,
      html: customerHtml,
    }),
  ]);

  if (adminResult.error || customerResult.error) {
    throw new Error(
      adminResult.error?.message ||
        customerResult.error?.message ||
        "Resend error",
    );
  }
}