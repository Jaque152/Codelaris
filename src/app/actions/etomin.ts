"use server";

import axios from "axios";
import { headers } from "next/headers";
import { sendOrderConfirmationEmails } from "@/lib/email";
import type { StoredOrder } from "@/lib/orders";
import { site } from "@/lib/site";

export interface EtominPaymentInput {
  order: StoredOrder;
  direccion: string;
  cardData: {
    number: string;
    name: string;
    month: string;
    year: string;
    cvv: string;
  };
  locale: "es" | "en";
}

export interface EtominPaymentResult {
  ok: boolean;
  status: "APPROVED" | "PENDING" | "DECLINED" | "ERROR";
  transactionId?: string;
  redirectTo?: string;
  message?: string;
}

const API_URL = "https://pagos.etomin.com/api/v1";

const etominClient = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    accept: "application/json",
    "content-type": "application/json",
    Origin: "https://pagos.etomin.com",
    Referer: "https://pagos.etomin.com/",
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  },
});

async function getAuthToken(): Promise<string> {
  const { data } = await etominClient.post("/signin", {
    email: process.env.ETOMIN_USER,
    password: process.env.ETOMIN_PASSWORD,
  });
  if (!data?.authToken) {
    throw new Error("No authToken returned by Etomin");
  }
  return data.authToken;
}

async function tokenizeCard(
  token: string,
  card: EtominPaymentInput["cardData"],
): Promise<string> {
  const { data } = await etominClient.post(
    "/card/tokenizer",
    {
      cardData: {
        cardNumber: card.number.replace(/\s/g, ""),
        cardholderName: card.name.trim(),
        expirationYear: card.year.trim(),
        expirationMonth: card.month.trim(),
      },
    },
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  if (!data?.cardNumberToken) {
    throw new Error("No cardNumberToken returned by Etomin");
  }
  return data.cardNumberToken;
}

export async function processEtominPayment(
  input: EtominPaymentInput,
): Promise<EtominPaymentResult> {
  const { order, direccion, cardData, locale } = input;

  try {
    const hdrs = await headers();
    const clientIp =
      hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      hdrs.get("x-real-ip") ||
      "127.0.0.1";

    const authToken = await getAuthToken();
    const cardNumberToken = await tokenizeCard(authToken, cardData);

    const salePayload = {
      amount: Number(order.total.toFixed(2)),
      currency: "484",
      reference: order.id,
      customerInformation: {
        firstName: order.customer.nombre,
        lastName: order.customer.apellidos,
        middleName: "",
        email: order.customer.email,
        phone1: order.customer.telefono,
        address1: direccion.trim(),
        address2: "",
        city: order.customer.ciudad,
        state: order.customer.estado,
        postalCode: order.customer.cp,
        country: "MX",
        company: order.customer.empresa || "",
        ip: clientIp,
      },
      cardData: {
        cardNumberToken,
        cvv: cardData.cvv.trim(),
      },
      items: order.lines.map((l) => ({
        title: l.name,
        amount: Number(l.price.toFixed(2)),
        quantity: l.qty,
        id: l.slug,
      })),
      redirectUrl: `${site.url}/pedido-confirmado?pedido=${encodeURIComponent(order.id)}`,
    };

    const { data } = await etominClient.post("/sale", salePayload, {
      headers: { Authorization: `Bearer ${authToken}` },
    });

    const txStatus = String(data?.status || "").toUpperCase();

    if (txStatus === "APPROVED") {
      try {
        await sendOrderConfirmationEmails({ order, locale });
      } catch (mailErr) {
        console.error("[Resend] Error enviando correos de compra:", mailErr);
      }
      return {
        ok: true,
        status: "APPROVED",
        transactionId: data?.transactionId,
      };
    }

    if (txStatus === "PENDING") {
      return {
        ok: true,
        status: "PENDING",
        transactionId: data?.transactionId,
        redirectTo: data?.redirectTo,
      };
    }

    return {
      ok: false,
      status: "DECLINED",
      message: data?.message || data?.error || undefined,
    };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error(
        "[Etomin] API error:",
        error.response?.status,
        error.response?.data,
      );
      const apiMsg =
        (error.response?.data as { message?: string; error?: string })
          ?.message ||
        (error.response?.data as { message?: string; error?: string })?.error;
      return {
        ok: false,
        status: "DECLINED",
        message: apiMsg,
      };
    }
    console.error("[Etomin] Unexpected error:", error);
    return {
      ok: false,
      status: "ERROR",
    };
  }
}