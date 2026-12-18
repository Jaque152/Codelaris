"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Field, FormSection } from "@/components/forms/field";
import { useCart } from "@/components/cart/cart-provider";
import { DuoImage } from "@/components/shop/bits";
import {
  EtominBadge,
  EtominSecureBadge,
} from "@/components/brand/payment-badges";
import { useI18n } from "@/i18n/context";
import type { Dictionary } from "@/i18n/types";
import {
  type StoredOrder,
  makeOrderId,
  saveOrder,
} from "@/lib/orders";
import { processEtominPayment } from "@/app/actions/etomin";
import { formatMXN, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const ESTADOS = [
  "Aguascalientes", "Baja California", "Baja California Sur", "Campeche", "Chiapas",
  "Chihuahua", "Ciudad de México", "Coahuila", "Colima", "Durango", "Estado de México",
  "Guanajuato", "Guerrero", "Hidalgo", "Jalisco", "Michoacán", "Morelos", "Nayarit",
  "Nuevo León", "Oaxaca", "Puebla", "Querétaro", "Quintana Roo", "San Luis Potosí",
  "Sinaloa", "Sonora", "Tabasco", "Tamaulipas", "Tlaxcala", "Veracruz", "Yucatán", "Zacatecas",
];

type FormState = {
  nombre: string;
  apellidos: string;
  email: string;
  telefono: string;
  empresa: string;
  direccion: string;
  estado: string;
  ciudad: string;
  cp: string;
  factura: boolean;
  rfc: string;
  razonSocial: string;
  regimen: string;
  usoCfdi: string;
  cpFiscal: string;
  cardNumber: string;
  cardName: string;
  cardExp: string;
  cardCvv: string;
  notas: string;
  terminos: boolean;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  nombre: "",
  apellidos: "",
  email: "",
  telefono: "",
  empresa: "",
  direccion: "",
  estado: "",
  ciudad: "",
  cp: "",
  factura: false,
  rfc: "",
  razonSocial: "",
  regimen: "",
  usoCfdi: "",
  cpFiscal: "",
  cardNumber: "",
  cardName: "",
  cardExp: "",
  cardCvv: "",
  notas: "",
  terminos: false,
};

const digits = (s: string) => s.replace(/\D/g, "");

function luhn(num: string) {
  let sum = 0;
  let dbl = false;
  for (let i = num.length - 1; i >= 0; i--) {
    let d = Number(num[i]);
    if (dbl) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    dbl = !dbl;
  }
  return num.length >= 13 && sum % 10 === 0;
}

function cardBrand(num: string) {
  if (/^4/.test(num)) return "Visa";
  if (/^(5[1-5]|2[2-7])/.test(num)) return "Mastercard";
  if (/^3[47]/.test(num)) return "American Express";
  return "";
}

function formatCard(v: string) {
  const d = digits(v).slice(0, 19);
  return d.replace(/(.{4})/g, "$1 ").trim();
}

function formatExp(v: string) {
  const d = digits(v).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
}

function expValid(v: string) {
  const m = /^(\d{2})\/(\d{2})$/.exec(v);
  if (!m) return false;
  const month = Number(m[1]);
  const year = 2000 + Number(m[2]);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  const end = new Date(year, month, 0, 23, 59, 59);
  return end >= now;
}

function validate(f: FormState, t: Dictionary): Errors {
  const v = t.pages.checkout.validation;
  const e: Errors = {};
  if (!f.nombre.trim()) e.nombre = v.firstName;
  if (!f.apellidos.trim()) e.apellidos = v.lastName;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))
    e.email = v.email;
  if (digits(f.telefono).length < 10) e.telefono = v.phone;
  if (!f.direccion.trim()) e.direccion = v.address;
  if (!f.estado) e.estado = v.state;
  if (!f.ciudad.trim()) e.ciudad = v.city;
  if (!/^\d{5}$/.test(f.cp)) e.cp = v.zip;
  if (f.factura) {
    if (!/^([A-ZÑ&]{3,4})\d{6}([A-Z\d]{3})$/i.test(f.rfc.trim()))
      e.rfc = v.rfc;
    if (!f.razonSocial.trim()) e.razonSocial = v.legalName;
    if (!f.regimen) e.regimen = v.taxRegime;
    if (!f.usoCfdi) e.usoCfdi = v.cfdiUse;
    if (!/^\d{5}$/.test(f.cpFiscal)) e.cpFiscal = v.taxZip;
  }

  const n = digits(f.cardNumber);
  if (!luhn(n)) e.cardNumber = v.cardNumber;
  if (f.cardName.trim().length < 3) e.cardName = v.cardName;
  if (!expValid(f.cardExp)) e.cardExp = v.cardExp;
  const CVVLen = cardBrand(n) === "American Express" ? 4 : 3;
  if (digits(f.cardCvv).length !== CVVLen) e.cardCvv = v.cardCvv(CVVLen);

  if (!f.terminos) e.terminos = v.terms;
  return e;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { t, locale } = useI18n();
  const ch = t.pages.checkout;
  const { lines, subtotal, iva, total, count, hydrated, clear } = useCart();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [placing, setPlacing] = useState(false);

  const brand = useMemo(
    () => cardBrand(digits(form.cardNumber)),
    [form.cardNumber],
  );

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    const next = { ...form, [key]: value };
    setForm(next);
    if (attempted) setErrors(validate(next, t));
  };

  const err = (k: keyof FormState) =>
    errors[k]
      ? { "aria-invalid": true as const, "aria-describedby": `${k}-error` }
      : {};

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (placing) return;
    setAttempted(true);
    const v = validate(form, t);
    setErrors(v);
    const keys = Object.keys(v);
    if (keys.length > 0) {
      toast.error(ch.validationToastTitle, {
        description: ch.validationToastDesc(keys.length),
      });
      document
        .querySelector(`[data-field="${keys[0]}"]`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setPlacing(true);
    const id = makeOrderId();
    const cardDigits = digits(form.cardNumber);
    const [expMonth, expYear] = form.cardExp.split("/");

    const order: StoredOrder = {
      id,
      date: new Date().toISOString(),
      customer: {
        nombre: form.nombre.trim(),
        apellidos: form.apellidos.trim(),
        email: form.email.trim(),
        telefono: form.telefono.trim(),
        empresa: form.empresa.trim() || undefined,
        estado: form.estado,
        ciudad: form.ciudad.trim(),
        cp: form.cp,
      },
      invoice: form.factura
        ? {
            rfc: form.rfc.trim().toUpperCase(),
            razonSocial: form.razonSocial.trim(),
            regimen: form.regimen,
            usoCfdi: form.usoCfdi,
            cpFiscal: form.cpFiscal,
          }
        : undefined,
      payment: {
        method: "card",
        brand: brand || "Tarjeta",
        last4: cardDigits.slice(-4),
      },
      lines: lines.map((l) => ({
        slug: l.slug,
        name: l.product.name,
        qty: l.qty,
        price: l.product.price,
        lineTotal: l.lineTotal,
      })),
      subtotal,
      iva,
      total,
      notes: form.notas.trim() || undefined,
    };

    const result = await processEtominPayment({
      order,
      direccion: form.direccion,
      cardData: {
        number: cardDigits,
        name: form.cardName.trim(),
        month: expMonth,
        year: expYear,
        cvv: digits(form.cardCvv),
      },
      locale,
    });

    if (!result.ok) {
      setPlacing(false);
      toast.error(
        result.status === "DECLINED"
          ? ch.paymentErrors.declined
          : ch.paymentErrors.gatewayError,
        { description: result.message || ch.paymentErrors.generic },
      );
      return;
    }

    saveOrder(order);

    if (result.status === "PENDING" && result.redirectTo) {
      window.location.href = result.redirectTo;
      return;
    }

    router.push(`/pedido-confirmado?pedido=${id}`);
    setTimeout(() => clear(), 300);
  }

  if (!hydrated) {
    return (
      <div className="wrap py-24">
        <div className="h-[60vh] animate-pulse bg-bone-2" />
      </div>
    );
  }

  if (lines.length === 0 && !placing) {
    return (
      <>
        <PageHeader
          crumbs={[
            { label: site.name, href: "/" },
            { label: ch.cartCrumb, href: "/carrito" },
            { label: ch.payCrumb },
          ]}
          title={ch.title}
          sun={false}
        />
        <section className="wrap py-20">
          <div className="flex flex-col items-center border border-ink bg-paper px-6 py-20 text-center">
            <div className="sun mb-10 h-28 w-28" aria-hidden="true" />
            <p className="display text-[clamp(1.8rem,3.4vw,2.6rem)] font-[750]">
              {ch.emptyTitle}
            </p>
            <p className="mt-4 max-w-md text-ink/65">{ch.emptyBody}</p>
            <Button asChild className="mt-9" size="lg">
              <Link href="/catalogo">
                {ch.emptyCta} <ArrowRight />
              </Link>
            </Button>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader
        crumbs={[
          { label: site.name, href: "/" },
          { label: ch.cartCrumb, href: "/carrito" },
          { label: ch.payCrumb },
        ]}
        title={ch.title}
        lead={ch.lead}
        sun={false}
      >
        <ol className="mt-10 flex flex-wrap items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.14em]">
          {ch.steps.map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              <span
                className={cn(
                  "flex items-center gap-2 rounded-full border px-3 py-1.5",
                  i === 1
                    ? "border-ink bg-ink text-bone"
                    : i === 0
                      ? "border-ink/30 text-ink/60"
                      : "border-ink/15 text-ink/40",
                )}
              >
                <span className={i === 1 ? "text-solar" : ""}>0{i + 1}</span>{" "}
                {s}
              </span>
              {i < 2 && <span className="h-px w-6 bg-ink/25" />}
            </li>
          ))}
        </ol>
      </PageHeader>

      <form onSubmit={onSubmit} noValidate className="bg-bone">
        <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-14 lg:col-span-7">
            {/* 1. contacto */}
            <FormSection
              step={ch.sections.contact.step}
              title={ch.sections.contact.title}
              description={ch.sections.contact.desc}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="nombre"
                  label={ch.fields.firstName}
                  required
                  error={errors.nombre}
                >
                  <Input
                    id="nombre"
                    autoComplete="given-name"
                    value={form.nombre}
                    onChange={(e) => set("nombre", e.target.value)}
                    {...err("nombre")}
                  />
                </Field>
                <Field
                  id="apellidos"
                  label={ch.fields.lastName}
                  required
                  error={errors.apellidos}
                >
                  <Input
                    id="apellidos"
                    autoComplete="family-name"
                    value={form.apellidos}
                    onChange={(e) => set("apellidos", e.target.value)}
                    {...err("apellidos")}
                  />
                </Field>
                <Field
                  id="email"
                  label={ch.fields.email}
                  required
                  error={errors.email}
                >
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder={ch.fields.emailPlaceholder}
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    {...err("email")}
                  />
                </Field>
                <Field
                  id="telefono"
                  label={ch.fields.phone}
                  required
                  error={errors.telefono}
                >
                  <Input
                    id="telefono"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder={ch.fields.phonePlaceholder}
                    value={form.telefono}
                    onChange={(e) => set("telefono", e.target.value)}
                    {...err("telefono")}
                  />
                </Field>
                <Field
                  id="empresa"
                  label={ch.fields.company}
                  optional
                  className="sm:col-span-2"
                >
                  <Input
                    id="empresa"
                    autoComplete="organization"
                    value={form.empresa}
                    onChange={(e) => set("empresa", e.target.value)}
                  />
                </Field>
              </div>
            </FormSection>

            {/* 2. facturación */}
            <FormSection
              step={ch.sections.billing.step}
              title={ch.sections.billing.title}
              description={ch.sections.billing.desc}
            >
              <div className="grid gap-5 sm:grid-cols-3">
                <Field
                  id="direccion"
                  label={ch.fields.address}
                  required
                  error={errors.direccion}
                  className="sm:col-span-3"
                >
                  <Input
                    id="direccion"
                    autoComplete="street-address"
                    placeholder={ch.fields.addressPlaceholder}
                    value={form.direccion}
                    onChange={(e) => set("direccion", e.target.value)}
                    {...err("direccion")}
                  />
                </Field>
                <Field
                  id="estado"
                  label={ch.fields.state}
                  required
                  error={errors.estado}
                >
                  <Select
                    value={form.estado}
                    onValueChange={(v) => set("estado", v)}
                  >
                    <SelectTrigger id="estado" {...err("estado")}>
                      <SelectValue placeholder={ch.fields.statePlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                      {ESTADOS.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field
                  id="ciudad"
                  label={ch.fields.city}
                  required
                  error={errors.ciudad}
                >
                  <Input
                    id="ciudad"
                    autoComplete="address-level2"
                    value={form.ciudad}
                    onChange={(e) => set("ciudad", e.target.value)}
                    {...err("ciudad")}
                  />
                </Field>
                <Field
                  id="cp"
                  label={ch.fields.zip}
                  required
                  error={errors.cp}
                >
                  <Input
                    id="cp"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={5}
                    value={form.cp}
                    onChange={(e) =>
                      set("cp", digits(e.target.value).slice(0, 5))
                    }
                    {...err("cp")}
                  />
                </Field>
              </div>

              <label
                htmlFor="factura"
                className={cn(
                  "mt-7 flex cursor-pointer items-start gap-4 border p-5 transition-colors",
                  form.factura
                    ? "border-ink bg-paper"
                    : "border-ink/15 hover:border-ink/40",
                )}
              >
                <Checkbox
                  id="factura"
                  checked={form.factura}
                  onCheckedChange={(c) => set("factura", c === true)}
                  className="mt-0.5"
                />
                <span>
                  <span className="block text-[15px] font-medium">
                    {ch.fields.requireInvoice}
                  </span>
                  <span className="mt-1 block text-[13.5px] text-ink/60">
                    {ch.fields.requireInvoiceDesc}
                  </span>
                </span>
              </label>

              {form.factura && (
                <div className="grid animate-fade-up gap-5 border border-t-0 border-ink bg-paper p-5 [animation-duration:400ms] sm:grid-cols-2">
                  <Field
                    id="rfc"
                    label={ch.fields.rfc}
                    required
                    error={errors.rfc}
                  >
                    <Input
                      id="rfc"
                      className="font-mono uppercase"
                      maxLength={13}
                      placeholder="XAXX010101000"
                      value={form.rfc}
                      onChange={(e) =>
                        set(
                          "rfc",
                          e.target.value.toUpperCase().replace(/\s/g, ""),
                        )
                      }
                      {...err("rfc")}
                    />
                  </Field>
                  <Field
                    id="razonSocial"
                    label={ch.fields.legalName}
                    required
                    error={errors.razonSocial}
                  >
                    <Input
                      id="razonSocial"
                      value={form.razonSocial}
                      onChange={(e) => set("razonSocial", e.target.value)}
                      {...err("razonSocial")}
                    />
                  </Field>
                  <Field
                    id="regimen"
                    label={ch.fields.taxRegime}
                    required
                    error={errors.regimen}
                    className="sm:col-span-2"
                  >
                    <Select
                      value={form.regimen}
                      onValueChange={(v) => set("regimen", v)}
                    >
                      <SelectTrigger id="regimen" {...err("regimen")}>
                        <SelectValue
                          placeholder={ch.fields.taxRegimePlaceholder}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {ch.regimenes.map((r) => (
                          <SelectItem key={r} value={r}>
                            {r}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field
                    id="usoCfdi"
                    label={ch.fields.cfdiUse}
                    required
                    error={errors.usoCfdi}
                  >
                    <Select
                      value={form.usoCfdi}
                      onValueChange={(v) => set("usoCfdi", v)}
                    >
                      <SelectTrigger id="usoCfdi" {...err("usoCfdi")}>
                        <SelectValue
                          placeholder={ch.fields.cfdiUsePlaceholder}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {ch.usosCfdi.map((u) => (
                          <SelectItem key={u} value={u}>
                            {u}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field
                    id="cpFiscal"
                    label={ch.fields.taxZip}
                    required
                    error={errors.cpFiscal}
                  >
                    <Input
                      id="cpFiscal"
                      inputMode="numeric"
                      maxLength={5}
                      value={form.cpFiscal}
                      onChange={(e) =>
                        set("cpFiscal", digits(e.target.value).slice(0, 5))
                      }
                      {...err("cpFiscal")}
                    />
                  </Field>
                </div>
              )}
            </FormSection>

            {/* 3. pago */}
            <FormSection
              step={ch.sections.payment.step}
              title={ch.sections.payment.title}
              description={ch.sections.payment.desc}
            >
              <div className="border border-ink bg-paper">
                <div className="flex items-center gap-4 border-b border-ink/12 p-5">
                  <CreditCard className="h-5 w-5 text-ink/70" />
                  <span className="flex-1 text-[15px] font-medium">
                    {ch.fields.cardOption}
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    <EtominBadge className="border border-[#DCE7ED]" />
                    <EtominSecureBadge className="border border-[#DCE7ED]" />
                  </span>
                </div>
                <div className="grid gap-5 p-5 sm:grid-cols-4">
                  <Field
                    id="cardNumber"
                    label={ch.fields.cardNumber}
                    required
                    error={errors.cardNumber}
                    className="sm:col-span-4"
                  >
                    <Input
                      id="cardNumber"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      placeholder="0000 0000 0000 0000"
                      value={form.cardNumber}
                      onChange={(e) =>
                        set("cardNumber", formatCard(e.target.value))
                      }
                      {...err("cardNumber")}
                    />
                  </Field>
                  <Field
                    id="cardName"
                    label={ch.fields.cardName}
                    required
                    error={errors.cardName}
                    className="sm:col-span-2"
                  >
                    <Input
                      id="cardName"
                      autoComplete="cc-name"
                      value={form.cardName}
                      onChange={(e) => set("cardName", e.target.value)}
                      {...err("cardName")}
                    />
                  </Field>
                  <Field
                    id="cardExp"
                    label={ch.fields.cardExp}
                    required
                    error={errors.cardExp}
                  >
                    <Input
                      id="cardExp"
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      placeholder="MM/AA"
                      maxLength={5}
                      value={form.cardExp}
                      onChange={(e) =>
                        set("cardExp", formatExp(e.target.value))
                      }
                      {...err("cardExp")}
                    />
                  </Field>
                  <Field
                    id="cardCvv"
                    label={ch.fields.cardCvv}
                    required
                    error={errors.cardCvv}
                  >
                    <Input
                      id="cardCvv"
                      type="password"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      placeholder="•••"
                      maxLength={4}
                      value={form.cardCvv}
                      onChange={(e) =>
                        set("cardCvv", digits(e.target.value).slice(0, 4))
                      }
                      {...err("cardCvv")}
                    />
                  </Field>
                </div>
              </div>
            </FormSection>

            {/* 4. notas */}
            <FormSection
              step={ch.sections.notes.step}
              title={ch.sections.notes.title}
              description={ch.sections.notes.desc}
            >
              <Field id="notas" label={ch.fields.notesLabel} optional>
                <Textarea
                  id="notas"
                  placeholder={ch.fields.notesPlaceholder}
                  value={form.notas}
                  onChange={(e) => set("notas", e.target.value)}
                />
              </Field>
            </FormSection>
          </div>

          {/* summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 border border-ink bg-paper shadow-[10px_10px_0_0_var(--ink)]">
              <div className="flex items-center justify-between border-b border-ink/12 px-6 py-5">
                <p className="eyebrow text-stone">
                  {ch.summary.headerCount(count)}
                </p>
                <Link
                  href="/carrito"
                  className="font-mono text-[10.5px] uppercase tracking-[0.12em] underline decoration-ink/25 underline-offset-4 hover:decoration-solar"
                >
                  {ch.summary.edit}
                </Link>
              </div>
              <ul className="max-h-[320px] divide-y divide-ink/10 overflow-y-auto px-6">
                {lines.map((l) => (
                  <li key={l.slug} className="flex items-center gap-4 py-4">
                    <div className="relative shrink-0">
                      <DuoImage
                        src={l.product.image}
                        alt=""
                        hover={false}
                        className="h-14 w-16 rounded-[2px]"
                      />
                      <span className="absolute -right-2 -top-2 z-10 grid h-5 min-w-5 place-content-center rounded-full bg-ink px-1 font-mono text-[10px] text-bone">
                        {l.qty}
                      </span>
                    </div>
                    <span className="flex-1 text-[14px] leading-snug">
                      {l.product.name}
                    </span>
                    <span className="font-mono text-[12.5px] tabular-nums">
                      {formatMXN(l.lineTotal)}
                    </span>
                  </li>
                ))}
              </ul>
              <dl className="space-y-2.5 border-t border-ink/12 px-6 py-5 font-mono text-[13px]">
                <div className="flex justify-between text-ink/70">
                  <dt>{ch.summary.subtotal}</dt>
                  <dd className="tabular-nums">{formatMXN(subtotal, true)}</dd>
                </div>
                <div className="flex justify-between text-ink/70">
                  <dt>{ch.summary.iva}</dt>
                  <dd className="tabular-nums">{formatMXN(iva, true)}</dd>
                </div>
              </dl>
              <div className="flex items-baseline justify-between border-t border-dashed border-ink/30 px-6 py-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                  {ch.summary.totalLabel}
                </span>
                <span className="display text-[34px] font-[780] tabular-nums tracking-[-0.04em]">
                  {formatMXN(total, true)}
                </span>
              </div>
              <div className="space-y-5 px-6 pb-6">
                <div data-field="terminos">
                  <label
                    htmlFor="terminos"
                    className="flex cursor-pointer items-start gap-3 text-[13.5px] leading-relaxed text-ink/75"
                  >
                    <Checkbox
                      id="terminos"
                      checked={form.terminos}
                      onCheckedChange={(c) => set("terminos", c === true)}
                      className="mt-0.5"
                      {...err("terminos")}
                    />
                    <span>
                      {ch.summary.termsStart}{" "}
                      <Link
                        href="/terminos-y-condiciones"
                        target="_blank"
                        className="font-medium text-ink underline underline-offset-2"
                      >
                        {ch.summary.termsLink}
                      </Link>
                      {ch.summary.termsMiddle1}{" "}
                      <Link
                        href="/aviso-de-privacidad"
                        target="_blank"
                        className="font-medium text-ink underline underline-offset-2"
                      >
                        {ch.summary.privacyLink}
                      </Link>{" "}
                      {ch.summary.termsMiddle2}{" "}
                      <Link
                        href="/politica-de-reembolsos"
                        target="_blank"
                        className="font-medium text-ink underline underline-offset-2"
                      >
                        {ch.summary.refundsLink}
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.terminos && (
                    <p
                      id="terminos-error"
                      className="mt-2 text-[12.5px] text-destructive"
                      role="alert"
                    >
                      ! {errors.terminos}
                    </p>
                  )}
                </div>
                <Button type="submit" size="lg" className="w-full" disabled={placing}>
                  <Lock />
                  {ch.summary.payAmount(formatMXN(total, true))}
                </Button>
                <p className="flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-stone">
                  <ShieldCheck className="h-3.5 w-3.5" /> {ch.summary.tlsBadge}
                </p>
              </div>
            </div>
            <Link
              href="/carrito"
              className="group mt-8 inline-flex items-center gap-2 text-[14px] font-medium"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span className="link-u">{ch.summary.backToCart}</span>
            </Link>
          </aside>
        </div>
      </form>

      {/* processing overlay */}
      {placing && (
        <div
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-forest/95 text-bone backdrop-blur-sm"
          role="status"
          aria-live="assertive"
        >
          <div className="sun h-32 w-32 animate-pulse" aria-hidden="true" />
          <p className="display mt-10 text-[28px] font-[750]">
            {ch.processing.title}
          </p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-bone/60">
            {ch.processing.subtitle}
          </p>
        </div>
      )}
    </>
  );
}