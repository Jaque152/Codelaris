"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Lock, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { CUSTOM_AGENT_SLUG, useCart } from "@/components/cart/cart-provider";
import { DuoImage, QtyStepper } from "@/components/shop/bits";
import {
  MastercardBadge,
  VisaBadge,
} from "@/components/brand/payment-badges";
import { useI18n } from "@/i18n/context";
import { formatMXN, site } from "@/lib/site";

export default function CartPage() {
  const { t } = useI18n();
  const c = t.pages.cart;
  const {
    lines,
    count,
    subtotal,
    iva,
    total,
    setQty,
    remove,
    clear,
    hydrated,
  } = useCart();

  return (
    <>
      <PageHeader
        crumbs={[{ label: site.name, href: "/" }, { label: c.crumb }]}
        title={c.title}
        lead={hydrated && count > 0 ? c.lead(count) : undefined}
        sun={false}
      />

      <section className="bg-bone">
        <div className="wrap py-14 md:py-20">
          {!hydrated ? (
            <div className="h-64 animate-pulse bg-bone-2" />
          ) : lines.length === 0 ? (
            <div className="relative flex flex-col items-center overflow-hidden border border-ink bg-paper px-6 py-20 text-center">
              <div className="sun mb-10 h-32 w-32" aria-hidden="true" />
              <p className="display text-[clamp(1.8rem,3.4vw,2.6rem)] font-[750]">
                {c.emptyTitle}
              </p>
              <p className="mt-4 max-w-md text-[16px] text-ink/65">
                {c.emptyBody}
              </p>
              <Button asChild className="mt-9" size="lg">
                <Link href="/catalogo">
                  {c.emptyCta} <ArrowRight />
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="hidden grid-cols-[1fr_140px_120px_40px] gap-6 border-b border-ink pb-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-stone md:grid">
                  <span>{c.colAgent}</span>
                  <span>{c.colQty}</span>
                  <span className="text-right">{c.colAmount}</span>
                  <span />
                </div>
                <ul>
                  {lines.map((l) => (
                    <li
                      key={l.slug}
                      className="grid grid-cols-[88px_1fr] gap-x-5 gap-y-4 border-b border-ink/12 py-6 md:grid-cols-[1fr_140px_120px_40px] md:items-center md:gap-6"
                    >
                      <div className="contents md:flex md:items-center md:gap-5">
                        <Link
                          href={l.slug === CUSTOM_AGENT_SLUG ? "/catalogo" : `/producto/${l.slug}`}
                          className="group row-span-2 md:row-span-1"
                        >
                          <DuoImage
                            src={l.product.image}
                            alt={l.product.name}
                            className="h-[88px] w-[88px] rounded-[2px] md:h-[84px] md:w-[112px]"
                          />
                        </Link>
                        <div className="min-w-0">
                          <p className="eyebrow text-[9.5px] text-stone">
                            {t.tiers[l.product.tier]?.name} ·{" "}
                            {formatMXN(l.product.price)} {c.eachSuffix}
                          </p>
                          <Link
                            href={l.slug === CUSTOM_AGENT_SLUG ? "/catalogo" : `/producto/${l.slug}`}
                            
                            className="mt-2 block text-[16px] font-medium leading-snug hover:text-solar-deep"
                          >
                            {l.product.name}
                          </Link>
                        </div>
                      </div>
                      <div className="col-start-2 flex items-center justify-between gap-4 md:col-start-auto md:block">
                        <QtyStepper
                          size="sm"
                          value={l.qty}
                          onChange={(v) => setQty(l.slug, v)}
                        />
                        <span className="font-mono text-[14px] tabular-nums md:hidden">
                          {formatMXN(l.lineTotal)}
                        </span>
                      </div>
                      <span className="hidden text-right font-mono text-[14px] tabular-nums md:block">
                        {formatMXN(l.lineTotal)}
                      </span>
                      <button
                        type="button"
                        onClick={() => remove(l.slug)}
                        className="col-start-2 inline-flex w-fit items-center gap-2 text-[13px] text-stone transition-colors hover:text-ink md:col-start-auto md:grid md:h-9 md:w-9 md:place-content-center md:rounded-full md:hover:bg-ink md:hover:text-bone"
                        aria-label={c.removeAria(l.product.name)}
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="md:sr-only">{c.removeLabel}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/catalogo"
                    className="group inline-flex items-center gap-2 text-[14.5px] font-medium"
                  >
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    <span className="link-u">{c.continueShopping}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={clear}
                    className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone underline decoration-ink/20 underline-offset-4 hover:text-ink"
                  >
                    {c.clearCart}
                  </button>
                </div>
              </div>

              <aside className="lg:col-span-4">
                <div className="sticky top-24 border border-ink bg-paper shadow-[8px_8px_0_0_var(--ink)]">
                  <div className="border-b border-ink/12 px-6 py-5">
                    <p className="eyebrow text-stone">{c.summaryHeading}</p>
                  </div>
                  <dl className="space-y-3 px-6 py-5 font-mono text-[13px]">
                    <div className="flex justify-between text-ink/70">
                      <dt>{c.subtotal}</dt>
                      <dd className="tabular-nums">
                        {formatMXN(subtotal, true)}
                      </dd>
                    </div>
                    <div className="flex justify-between text-ink/70">
                      <dt>{c.iva}</dt>
                      <dd className="tabular-nums">{formatMXN(iva, true)}</dd>
                    </div>
                    <div className="flex justify-between text-ink/70">
                      <dt>{c.delivery}</dt>
                      <dd>{c.deliveryValue}</dd>
                    </div>
                  </dl>
                  <div className="flex items-baseline justify-between border-t border-dashed border-ink/30 px-6 py-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                      {c.total}
                    </span>
                    <span className="display text-[32px] font-[780] tabular-nums tracking-[-0.04em]">
                      {formatMXN(total, true)}
                    </span>
                  </div>
                  <div className="px-6 pb-6">
                    <Button asChild size="lg" className="w-full">
                      <Link href="/checkout">
                        {c.proceedCta} <ArrowRight />
                      </Link>
                    </Button>
                    <p className="mt-4 flex items-center justify-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-stone">
                      <Lock className="h-3 w-3" /> {c.secureBadge}
                    </p>
                    <div className="mt-4 flex justify-center gap-2">
                      <VisaBadge className="border border-ink/10" />
                      <MastercardBadge className="border border-ink/10" />
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}