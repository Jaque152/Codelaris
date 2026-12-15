"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Field } from "@/components/forms/field";
import { submitContactForm } from "@/app/actions/contact";
import { useI18n } from "@/i18n/context";
import type { ContactSubjectValue, Dictionary } from "@/i18n/types";
import { products, tiers } from "@/lib/products";
import { site } from "@/lib/site";

const SUBJECT_VALUES: ContactSubjectValue[] = [
  "informacion",
  "cotizacion",
  "soporte",
  "facturacion",
  "alianzas",
  "otro",
];

type State = {
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
  asunto: string;
  agente: string;
  mensaje: string;
  privacidad: boolean;
  _honey: string;
};

type Errors = Partial<Record<keyof State, string>>;

const initial: State = {
  nombre: "",
  email: "",
  telefono: "",
  empresa: "",
  asunto: "",
  agente: "",
  mensaje: "",
  privacidad: false,
  _honey: "",
};

function validate(s: State, t: Dictionary): Errors {
  const v = t.contactForm.validation;
  const e: Errors = {};
  if (s.nombre.trim().length < 2) e.nombre = v.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.email.trim())) e.email = v.email;
  if (s.telefono && s.telefono.replace(/\D/g, "").length < 10)
    e.telefono = v.phone;
  if (!s.asunto) e.asunto = v.subject;
  if (s.mensaje.trim().length < 20) e.mensaje = v.message;
  if (!s.privacidad) e.privacidad = v.privacy;
  return e;
}

export function ContactForm() {
  const { t, locale } = useI18n();
  const cf = t.contactForm;

  const [form, setForm] = useState<State>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  useEffect(() => {
    const a = new URLSearchParams(window.location.search).get("asunto");
    if (a && SUBJECT_VALUES.includes(a as ContactSubjectValue)) {
      setForm((f) => ({ ...f, asunto: a }));
    }
  }, []);

  const set = <K extends keyof State>(key: K, value: State[K]) => {
    const next = { ...form, [key]: value };
    setForm(next);
    if (attempted) setErrors(validate(next, t));
  };

  const err = (k: keyof State) =>
    errors[k]
      ? { "aria-invalid": true as const, "aria-describedby": `${k}-error` }
      : {};

  const asuntoLabel =
    cf.subjects[form.asunto as ContactSubjectValue] ?? "";

  const agenteLabel =
    form.agente === "nolose"
      ? cf.unknownAgent
      : form.agente
        ? (t.products[form.agente]?.name ??
          products.find((p) => p.slug === form.agente)?.name ??
          "")
        : "";

  const mailtoFallback = `mailto:${site.email}?subject=${encodeURIComponent(
    `${cf.mailSubjectPrefix} · ${asuntoLabel}`,
  )}&body=${encodeURIComponent(
    `${form.mensaje}\n\n— ${form.nombre}\n${form.email}${form.telefono ? `\n${form.telefono}` : ""}${form.empresa ? `\n${form.empresa}` : ""}`,
  )}`;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setAttempted(true);
    const v = validate(form, t);
    setErrors(v);
    const keys = Object.keys(v);
    if (keys.length) {
      document
        .querySelector(`[data-field="c-${keys[0]}"], [data-field="${keys[0]}"]`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (form._honey) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    const res = await submitContactForm({
      nombre: form.nombre,
      email: form.email,
      telefono: form.telefono,
      empresa: form.empresa,
      asuntoLabel,
      agenteLabel,
      mensaje: form.mensaje,
      locale,
    });

    if (res.ok) {
      setStatus("sent");
      toast.success(cf.toastSuccessTitle, { description: cf.toastSuccessDesc });
    } else {
      setStatus("error");
      toast.error(cf.toastErrorTitle, { description: cf.toastErrorDesc });
    }
  }

  if (status === "sent") {
    return (
      <div
        className="relative overflow-hidden border border-ink bg-forest p-8 text-bone shadow-[10px_10px_0_0_var(--solar)] sm:p-12"
        role="status"
      >
        <div
          className="sun pointer-events-none absolute -bottom-24 -right-24 h-72 w-72"
          aria-hidden="true"
        />
        <span className="relative grid h-14 w-14 place-content-center rounded-full bg-solar text-ink">
          <Check className="h-7 w-7" strokeWidth={2.5} />
        </span>
        <p className="eyebrow relative mt-8 text-phosphor">{cf.sent.eyebrow}</p>
        <h2 className="display relative mt-4 text-[clamp(2rem,4vw,3rem)] font-[780]">
          {cf.sent.thanks(form.nombre.split(" ")[0])}
        </h2>
        <p className="relative mt-5 max-w-md text-[16px] leading-relaxed text-bone/75">
          {cf.sent.bodyStart}{" "}
          <strong className="text-bone">{asuntoLabel.toLowerCase()}</strong>.{" "}
          {cf.sent.bodyMiddle}{" "}
          <strong className="text-bone">{form.email}</strong> {cf.sent.bodyEnd}
        </p>
        <div className="relative mt-9 flex flex-wrap gap-3">
          <Button
            variant="bone"
            onClick={() => {
              setForm(initial);
              setErrors({});
              setAttempted(false);
              setStatus("idle");
            }}
          >
            {cf.sent.sendAnother}
          </Button>
          <Button asChild variant="outline-light">
            <Link href="/catalogo">{cf.sent.viewCatalog}</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative">
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        value={form._honey}
        onChange={(e) => set("_honey", e.target.value)}
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden="true"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id="c-nombre"
          label={cf.fields.name}
          required
          error={errors.nombre}
        >
          <Input
            id="c-nombre"
            autoComplete="name"
            value={form.nombre}
            onChange={(e) => set("nombre", e.target.value)}
            {...err("nombre")}
          />
        </Field>
        <Field
          id="c-email"
          label={cf.fields.email}
          required
          error={errors.email}
        >
          <Input
            id="c-email"
            type="email"
            autoComplete="email"
            placeholder={cf.fields.emailPlaceholder}
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            {...err("email")}
          />
        </Field>
        <Field
          id="c-telefono"
          label={cf.fields.phone}
          optional
          error={errors.telefono}
        >
          <Input
            id="c-telefono"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={cf.fields.phonePlaceholder}
            value={form.telefono}
            onChange={(e) => set("telefono", e.target.value)}
            {...err("telefono")}
          />
        </Field>
        <Field id="c-empresa" label={cf.fields.company} optional>
          <Input
            id="c-empresa"
            autoComplete="organization"
            value={form.empresa}
            onChange={(e) => set("empresa", e.target.value)}
          />
        </Field>
        <div data-field="asunto">
          <Field
            id="c-asunto"
            label={cf.fields.subject}
            required
            error={errors.asunto}
          >
            <Select
              value={form.asunto}
              onValueChange={(v) => set("asunto", v)}
            >
              <SelectTrigger id="c-asunto" {...err("asunto")}>
                <SelectValue placeholder={cf.fields.subjectPlaceholder} />
              </SelectTrigger>
              <SelectContent>
                {SUBJECT_VALUES.map((val) => (
                  <SelectItem key={val} value={val}>
                    {cf.subjects[val]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>
        <Field id="c-agente" label={cf.fields.agent} optional>
          <Select value={form.agente} onValueChange={(v) => set("agente", v)}>
            <SelectTrigger id="c-agente">
              <SelectValue placeholder={cf.fields.agentPlaceholder} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="nolose">{cf.unknownAgent}</SelectItem>
              {tiers.map((tier) => (
                <SelectGroup key={tier.slug}>
                  <SelectLabel className="px-3 pb-1 pt-3 font-mono text-[9.5px] font-normal uppercase tracking-[0.14em] text-stone">
                    {t.tiers[tier.slug]?.name ?? tier.name}
                  </SelectLabel>
                  {products
                    .filter((p) => p.tier === tier.slug)
                    .map((p) => (
                      <SelectItem key={p.slug} value={p.slug}>
                        {t.products[p.slug]?.name ?? p.name}
                      </SelectItem>
                    ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <div className="sm:col-span-2" data-field="mensaje">
          <Field
            id="c-mensaje"
            label={cf.fields.message}
            required
            error={errors.mensaje}
            hint={cf.fields.messageHint(form.mensaje.trim().length)}
          >
            <Textarea
              id="c-mensaje"
              rows={6}
              placeholder={cf.fields.messagePlaceholder}
              value={form.mensaje}
              onChange={(e) => set("mensaje", e.target.value)}
              {...err("mensaje")}
            />
          </Field>
        </div>
      </div>

      <div className="mt-7" data-field="privacidad">
        <label
          htmlFor="c-privacidad"
          className="flex cursor-pointer items-start gap-3 text-[14px] leading-relaxed text-ink/75"
        >
          <Checkbox
            id="c-privacidad"
            checked={form.privacidad}
            onCheckedChange={(c) => set("privacidad", c === true)}
            className="mt-0.5"
            {...err("privacidad")}
          />
          <span>
            {cf.privacyPrefix}{" "}
            <Link
              href="/aviso-de-privacidad"
              target="_blank"
              className="font-medium text-ink underline underline-offset-2"
            >
              {cf.privacyLink}
            </Link>{" "}
            {cf.privacySuffix}
          </span>
        </label>
        {errors.privacidad && (
          <p
            id="privacidad-error"
            className="mt-2 text-[12.5px] text-destructive"
            role="alert"
          >
            ! {errors.privacidad}
          </p>
        )}
      </div>

      {status === "error" && (
        <div
          className="mt-7 border-l-2 border-destructive bg-paper p-4 text-[14px] text-ink/75"
          role="alert"
        >
          {cf.errorBannerStart}{" "}
          <a href={mailtoFallback} className="font-medium text-ink underline">
            {cf.errorBannerLink}
          </a>{" "}
          {cf.errorBannerEnd} {site.email}.
        </div>
      )}

      <div className="mt-9 flex flex-wrap items-center gap-5">
        <Button
          type="submit"
          size="lg"
          disabled={status === "sending"}
          className="min-w-[220px]"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="animate-spin" /> {cf.sending}
            </>
          ) : (
            <>
              {cf.submit}{" "}
              <ArrowRight className="transition-transform group-hover/btn:translate-x-1" />
            </>
          )}
        </Button>
        <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-stone">
          {cf.sentTo} {site.email}
        </p>
      </div>
    </form>
  );
}