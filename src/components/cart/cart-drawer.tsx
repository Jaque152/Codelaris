"use client";

import Link from "next/link";
import { ArrowRight, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { CUSTOM_AGENT_SLUG, useCart } from "@/components/cart/cart-provider";
import { DuoImage, QtyStepper } from "@/components/shop/bits";
import { useI18n } from "@/i18n/context";
import { formatMXN } from "@/lib/site";

export function CartDrawer() {
  const { t } = useI18n();
  const {
    drawerOpen,
    setDrawerOpen,
    lines,
    count,
    subtotal,
    iva,
    total,
    setQty,
    remove,
  } = useCart();

  return (
    <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
      <SheetContent side="right" className="flex flex-col gap-0 p-0">
        <div className="border-b border-ink/12 px-6 pb-5 pt-6">
          <p className="eyebrow text-stone">{t.cart.drawerEyebrow}</p>
          <SheetTitle className="display mt-3 text-[30px] font-[750]">
            {t.cart.drawerTitle}{" "}
            <span className="font-mono text-[14px] font-normal tracking-normal text-stone">
              ({count})
            </span>
          </SheetTitle>
          <SheetDescription className="sr-only">
            {t.cart.drawerDescription}
          </SheetDescription>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="sun mb-8 h-28 w-28 opacity-90" aria-hidden="true" />
            <p className="display text-2xl font-[700]">{t.cart.emptyTitle}</p>
            <p className="mt-3 max-w-xs text-[15px] text-stone">
              {t.cart.emptyBody}
            </p>
            <Button asChild className="mt-8" onClick={() => setDrawerOpen(false)}>
              <Link href="/catalogo">
                {t.cart.emptyCta} <ArrowRight />
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-6">
              {lines.map((l) => {
                const href =
                  l.slug === CUSTOM_AGENT_SLUG
                    ? "/catalogo"
                    : `/producto/${l.slug}`;

                return (
                  <li key={l.slug} className="flex gap-4 py-5">
                    <Link
                      href={href}
                      onClick={() => setDrawerOpen(false)}
                      className="group shrink-0"
                    >
                      <DuoImage
                        src={l.product.image}
                        alt={l.product.name}
                        className="h-[72px] w-[92px] rounded-[2px]"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="eyebrow text-[9.5px] text-stone">
                            {t.tiers[l.product.tier]?.name}
                          </p>
                          <Link
                            href={href}
                            onClick={() => setDrawerOpen(false)}
                            className="mt-1.5 block text-[15px] font-medium leading-snug hover:text-solar-deep"
                          >
                            {l.product.name}
                          </Link>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(l.slug)}
                          className="-mr-1 grid h-8 w-8 shrink-0 place-content-center rounded-full text-stone transition-colors hover:bg-ink hover:text-bone"
                          aria-label={t.cart.removeAria(l.product.name)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <QtyStepper
                          size="sm"
                          value={l.qty}
                          onChange={(v) => setQty(l.slug, v)}
                        />
                        <span className="font-mono text-[13px] tabular-nums">
                          {formatMXN(l.lineTotal)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-ink bg-bone-2/60 px-6 pb-6 pt-5">
              <dl className="space-y-2 font-mono text-[12.5px]">
                <div className="flex justify-between text-stone">
                  <dt>{t.cart.subtotal}</dt>
                  <dd className="tabular-nums">{formatMXN(subtotal, true)}</dd>
                </div>
                <div className="flex justify-between text-stone">
                  <dt>{t.cart.iva}</dt>
                  <dd className="tabular-nums">{formatMXN(iva, true)}</dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-dashed border-ink/25 pt-3 text-ink">
                  <dt className="uppercase tracking-[0.14em]">{t.cart.total}</dt>
                  <dd className="display text-[26px] font-[750] tabular-nums tracking-[-0.04em]">
                    {formatMXN(total, true)}
                  </dd>
                </div>
              </dl>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Button
                  asChild
                  variant="outline"
                  onClick={() => setDrawerOpen(false)}
                >
                  <Link href="/carrito">{t.cart.viewCart}</Link>
                </Button>
                <Button asChild onClick={() => setDrawerOpen(false)}>
                  <Link href="/checkout">
                    {t.cart.checkout} <ArrowRight />
                  </Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}