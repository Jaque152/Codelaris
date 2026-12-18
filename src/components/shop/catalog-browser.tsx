"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { ProductCard } from "@/components/shop/product-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCart } from "@/components/cart/cart-provider";
import { useI18n } from "@/i18n/context";
import { localizeProduct } from "@/i18n/helpers";
import { type TierSlug, products, tiers } from "@/lib/products";
import { cn } from "@/lib/utils";

type Sort = "default" | "price-asc" | "price-desc" | "name";

export function CatalogBrowser({ initialTier }: { initialTier?: TierSlug }) {
  const { addCustom } = useCart();
  const { locale, t } = useI18n();
  const cc = t.shop.customCard;
  const [tier, setTier] = useState<TierSlug | "all">(initialTier ?? "all");
  const [sort, setSort] = useState<Sort>("default");
  const [customAmount, setCustomAmount] = useState("");
  const [customLabel, setCustomLabel] = useState("");
  const [customError, setCustomError] = useState("");

  function handleAddCustom(e: React.FormEvent) {
    e.preventDefault();
    const numeric = Number(customAmount.replace(/[^0-9.]/g, ""));
    if (!Number.isFinite(numeric) || numeric < 100) {
      setCustomError(cc.amountError);
      return;
    }
    setCustomError("");
    addCustom(numeric, customLabel, { openDrawer: true });
    setCustomAmount("");
    setCustomLabel("");
  }

  const list = useMemo(() => {
    const base = (
      tier === "all" ? products : products.filter((p) => p.tier === tier)
    ).map((p) => localizeProduct(p, t));
    const sorted = [...base];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "name")
      sorted.sort((a, b) => a.name.localeCompare(b.name, locale));
    return sorted;
  }, [tier, sort, t, locale]);

  const tabs: { value: TierSlug | "all"; label: string; count: number }[] = [
    { value: "all", label: t.shop.allTab, count: products.length },
    ...tiers.map((item) => ({
      value: item.slug,
      label: t.tiers[item.slug].name,
      count: products.filter((p) => p.tier === item.slug).length,
    })),
  ];

  return (
    <section className="bg-bone">
      {/* toolbar */}
      <div className="sticky top-[68px] z-30 border-b border-ink/12 bg-bone/90 backdrop-blur-md">
        <div className="wrap flex flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between">
          <div
            className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1"
            role="tablist"
            aria-label={t.shop.filterAria}
          >
            {tabs.map((tab) => {
              const active = tier === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTier(tab.value)}
                  className={cn(
                    "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[13.5px] transition-colors",
                    active
                      ? "border-ink bg-ink text-bone"
                      : "border-ink/15 text-ink/75 hover:border-ink hover:text-ink",
                  )}
                >
                  {tab.label}
                  <span
                    className={cn(
                      "font-mono text-[10px]",
                      active ? "text-solar" : "text-stone",
                    )}
                  >
                    {String(tab.count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center justify-between gap-4 md:justify-end">
            <p
              className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-stone"
              aria-live="polite"
            >
              {t.shop.showingResults(list.length)}
            </p>
            <Select value={sort} onValueChange={(v) => setSort(v as Sort)}>
              <SelectTrigger
                className="h-10 w-[210px] text-[13.5px]"
                aria-label={t.shop.sortAria}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end">
                <SelectItem value="default">{t.shop.sortDefault}</SelectItem>
                <SelectItem value="price-asc">{t.shop.sortPriceAsc}</SelectItem>
                <SelectItem value="price-desc">
                  {t.shop.sortPriceDesc}
                </SelectItem>
                <SelectItem value="name">{t.shop.sortName}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="wrap py-12 md:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <ProductCard
              key={p.slug}
              product={p}
              index={i}
              className="animate-fade-up"
            />
          ))}

          {/* custom agent */}
          <article className="relative flex min-h-[420px] flex-col justify-between overflow-hidden border border-ink bg-forest p-7 text-bone">
            <div
              className="sun pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 opacity-70"
              aria-hidden="true"
            />
            <div className="relative">
              <p className="eyebrow text-phosphor">{cc.eyebrow}</p>
              <h3 className="display mt-5 text-[32px] font-[780] leading-tight">
                {cc.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-bone/75">
                {cc.body}
              </p>
            </div>

            <form onSubmit={handleAddCustom} className="relative mt-6 space-y-3" noValidate>
              <div>
                <label
                  htmlFor="custom-amount"
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-bone/70"
                >
                  {cc.amountLabel}
                </label>
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-[14px] text-bone/60">
                    $
                  </span>
                  <input
                    id="custom-amount"
                    type="number"
                    min={100}
                    step="any"
                    inputMode="decimal"
                    placeholder={cc.amountPlaceholder}
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      if (customError) setCustomError("");
                    }}
                    className="h-11 w-full border border-bone/25 bg-ink/40 pl-8 pr-4 font-mono text-[15px] text-bone placeholder:text-bone/40 focus:border-phosphor focus:outline-none"
                  />
                </div>
                {customError && (
                  <p className="mt-1.5 text-[12px] text-phosphor" role="alert">
                    ! {customError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="custom-concept"
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-bone/70"
                >
                  {cc.conceptLabel}
                </label>
                <input
                  id="custom-concept"
                  type="text"
                  maxLength={60}
                  placeholder={cc.conceptPlaceholder}
                  value={customLabel}
                  onChange={(e) => setCustomLabel(e.target.value)}
                  className="mt-1.5 h-10 w-full border border-bone/25 bg-ink/40 px-3.5 text-[14px] text-bone placeholder:text-bone/40 focus:border-phosphor focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2.5 bg-bone px-5 py-3 text-[14.5px] font-medium text-ink transition-colors hover:bg-solar"
              >
                <ShoppingBag className="h-4 w-4" />
                {cc.addCta}
              </button>

              <Link
                href="/contacto?asunto=cotizacion"
                className="inline-flex items-center gap-1.5 pt-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-bone/70 underline decoration-bone/30 underline-offset-4 transition-colors hover:text-phosphor hover:decoration-phosphor"
              >
                {cc.quoteLink}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </form>
          </article>
        </div>
      </div>
    </section>
  );
}