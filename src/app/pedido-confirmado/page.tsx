"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/context";
import { type StoredOrder, getOrder } from "@/lib/orders";
import { formatMXN, site } from "@/lib/site";

export default function OrderConfirmedPage() {
  const { locale, t } = useI18n();
  const oc = t.pages.orderConfirmed;
  const [order, setOrder] = useState<StoredOrder | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("pedido");
    setOrder(getOrder(id));
    setLoaded(true);
  }, []);

  if (!loaded) {
    return (
      <div className="wrap py-24">
        <div className="h-[50vh] animate-pulse bg-bone-2" />
      </div>
    );
  }

  if (!order) {
    return (
      <section className="wrap flex flex-col items-center py-28 text-center">
        <div className="sun mb-10 h-28 w-28" aria-hidden="true" />
        <h1 className="display text-[clamp(2rem,4vw,3rem)] font-[780]">
          {oc.notFoundTitle}
        </h1>
        <p className="mt-4 max-w-md text-ink/65">
          {oc.notFoundBody}{" "}
          <a href={`mailto:${site.email}`} className="text-ink underline">
            {site.email}
          </a>
          .
        </p>
        <Button asChild className="mt-9">
          <Link href="/catalogo">{oc.notFoundCta}</Link>
        </Button>
      </section>
    );
  }

  const date = new Date(order.date).toLocaleString(
    locale === "es" ? "es-MX" : "en-US",
    {
      dateStyle: "long",
      timeStyle: "short",
    },
  );

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink bg-forest text-bone">
        <div className="grid-lines pointer-events-none absolute inset-0 text-bone/50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div
          className="sun pointer-events-none absolute -bottom-[28vmin] right-[-10vmin] h-[70vmin] max-h-[640px] w-[70vmin] max-w-[640px] animate-sun-rise"
          aria-hidden="true"
        />
        <div className="wrap relative py-16 md:py-24">
          <span className="grid h-14 w-14 animate-fade-up place-content-center rounded-full bg-solar text-ink">
            <Check className="h-7 w-7" strokeWidth={2.5} />
          </span>
          <p className="eyebrow mt-8 animate-fade-up text-phosphor [animation-delay:60ms]">
            {oc.eyebrow}
          </p>
          <h1 className="display mt-5 max-w-[16ch] animate-fade-up text-[clamp(2.4rem,6vw,5rem)] font-[800] [animation-delay:120ms]">
            {oc.thanks(order.customer.nombre)}
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-[17px] leading-relaxed text-bone/75 [animation-delay:180ms]">
            {oc.cardSummary(
              order.payment.brand ?? "Card",
              order.payment.last4 ?? "****",
              order.customer.email,
            )}
          </p>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-5 font-mono text-[11px] uppercase tracking-[0.14em] text-bone/55">
            <div>
              <dt>{oc.orderNumberLabel}</dt>
              <dd className="mt-2 text-[17px] normal-case tracking-normal text-solar">
                {order.id}
              </dd>
            </div>
            <div>
              <dt>{oc.dateLabel}</dt>
              <dd className="mt-2 text-[14px] normal-case tracking-normal text-bone">
                {date}
              </dd>
            </div>
            <div>
              <dt>{oc.totalLabel}</dt>
              <dd className="mt-2 text-[17px] normal-case tracking-normal text-bone">
                {formatMXN(order.total, true)}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="bg-bone">
        <div className="wrap grid gap-12 py-16 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-stone">{oc.detailHeading}</p>
            <ul className="mt-6 border-t border-ink">
              {order.lines.map((l) => (
                <li
                  key={l.slug}
                  className="flex items-baseline justify-between gap-6 border-b border-ink/12 py-4"
                >
                  <span className="text-[15.5px]">
                    <span className="mr-3 font-mono text-[12px] text-solar-deep">
                      {l.qty}×
                    </span>
                    <Link href={`/producto/${l.slug}`} className="hover:underline">
                      {t.products[l.slug]?.name ?? l.name}
                    </Link>
                  </span>
                  <span className="font-mono text-[13px] tabular-nums">
                    {formatMXN(l.lineTotal)}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="mt-5 space-y-2 font-mono text-[13px]">
              <div className="flex justify-between text-ink/70">
                <dt>{oc.subtotal}</dt>
                <dd>{formatMXN(order.subtotal, true)}</dd>
              </div>
              <div className="flex justify-between text-ink/70">
                <dt>{oc.iva}</dt>
                <dd>{formatMXN(order.iva, true)}</dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-dashed border-ink/30 pt-3">
                <dt className="uppercase tracking-[0.14em]">{oc.total}</dt>
                <dd className="display text-[28px] font-[780] tracking-[-0.04em]">
                  {formatMXN(order.total, true)}
                </dd>
              </div>
            </dl>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <div className="border border-ink/15 bg-paper p-5">
                <p className="eyebrow text-stone">{oc.customerHeading}</p>
                <p className="mt-3 text-[15px] font-medium">
                  {order.customer.nombre} {order.customer.apellidos}
                </p>
                {order.customer.empresa && (
                  <p className="text-[14px] text-ink/70">
                    {order.customer.empresa}
                  </p>
                )}
                <p className="mt-2 text-[14px] text-ink/70">
                  {order.customer.email}
                </p>
                <p className="text-[14px] text-ink/70">
                  {order.customer.telefono}
                </p>
                <p className="mt-2 text-[14px] text-ink/70">
                  {order.customer.ciudad}, {order.customer.estado} ·{" "}
                  {order.customer.cp}
                </p>
              </div>
              <div className="border border-ink/15 bg-paper p-5">
                <p className="eyebrow text-stone">{oc.billingHeading}</p>
                {order.invoice ? (
                  <>
                    <p className="mt-3 font-mono text-[14px]">
                      {order.invoice.rfc}
                    </p>
                    <p className="text-[14px] text-ink/70">
                      {order.invoice.razonSocial}
                    </p>
                    <p className="mt-2 text-[13px] text-ink/60">
                      {order.invoice.regimen}
                    </p>
                    <p className="text-[13px] text-ink/60">
                      {order.invoice.usoCfdi}
                    </p>
                  </>
                ) : (
                  <p className="mt-3 text-[14px] text-ink/70">{oc.noInvoice}</p>
                )}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-ink bg-paper p-7 shadow-[8px_8px_0_0_var(--solar)]">
              <p className="eyebrow text-stone">{oc.nextStepsHeading}</p>
              <ol className="mt-6 space-y-6">
                {oc.nextSteps.map((s, i) => (
                  <li key={s.t} className="flex gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-content-center rounded-full bg-ink font-mono text-[11px] text-solar">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="text-[15.5px] font-medium">{s.t}</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-ink/65">
                        {s.d}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-8 border-t border-ink/12 pt-6">
                <p className="text-[14px] text-ink/70">{oc.questions}</p>
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(oc.mailSubject(order.id))}`}
                  className="mt-2 inline-flex items-center gap-2 font-medium text-ink hover:text-solar-deep"
                >
                  <Mail className="h-4 w-4" /> {site.email}
                </a>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/catalogo">
                  {oc.keepExploring} <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/">{oc.goHome}</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}