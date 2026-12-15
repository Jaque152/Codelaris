"use client";

import Link from "next/link";
import { AddToCart } from "@/components/shop/add-to-cart";
import { DuoImage, Price } from "@/components/shop/bits";
import { ProductCard } from "@/components/shop/product-card";
import { useI18n } from "@/i18n/context";
import { localizeProduct } from "@/i18n/helpers";
import { type Product, getTier, products } from "@/lib/products";

export function ProductView({ rawProduct }: { rawProduct: Product }) {
  const { t } = useI18n();
  const product = localizeProduct(rawProduct, t);
  const tier = getTier(product.tier);
  const tierName = t.tiers[product.tier]?.name ?? tier?.name ?? "";
  const pp = t.pages.product;

  const related = products
    .filter((p) => p.tier === product.tier && p.slug !== product.slug)
    .slice(0, 3);
  const sku = `CDL-${String(product.id).padStart(3, "0")}`;

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/12 bg-bone">
        <div className="grid-lines pointer-events-none absolute inset-0 text-ink [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <div className="wrap relative pb-16 pt-8 md:pb-24 md:pt-10">
          <nav aria-label={t.common.breadcrumbAria}>
            <ol className="eyebrow flex flex-wrap items-center gap-2 text-stone">
              <li>
                <Link href="/" className="link-u">
                  {pp.homeCrumb}
                </Link>
              </li>
              <li className="text-solar">/</li>
              <li>
                <Link href={`/escala/${product.tier}`} className="link-u">
                  {tierName}
                </Link>
              </li>
              <li className="text-solar">/</li>
              <li className="max-w-[40ch] truncate text-ink">{product.name}</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="group relative animate-fade-up">
                <DuoImage
                  src={product.image}
                  alt={product.name}
                  eager
                  className="aspect-[4/3] w-full rounded-[2px] border border-ink"
                />
                <span
                  className="absolute -left-2 -top-2 h-4 w-4 border-l-2 border-t-2 border-solar"
                  aria-hidden="true"
                />
                <span
                  className="absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 border-solar"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-4 flex justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-stone">
                <span>SKU · {sku}</span>
                <span>{pp.tierScale(tier?.index ?? "01")}</span>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pt-2">
              <p className="eyebrow flex animate-fade-up items-center gap-3 text-stone">
                <span className="h-2 w-2 rounded-full bg-solar" />
                {pp.tierPrefix(tierName)}
              </p>
              <h1 className="display mt-6 animate-fade-up text-[clamp(2.2rem,4.4vw,3.6rem)] font-[780] [animation-delay:60ms]">
                {product.name}
              </h1>
              <div className="mt-8 animate-fade-up [animation-delay:120ms]">
                <Price value={product.price} size="xl" />
                <p className="mt-3 font-mono text-[11px] text-stone">
                  {pp.priceNote}
                </p>
              </div>
              <p className="mt-8 max-w-xl animate-fade-up text-[18px] leading-[1.6] text-ink/80 [animation-delay:180ms]">
                {product.short}
              </p>
              <div className="my-8 h-px bg-ink/12" />
              <div className="animate-fade-up [animation-delay:240ms]">
                <AddToCart slug={product.slug} name={product.name} />
              </div>
              <ul className="mt-8 grid gap-2.5 sm:grid-cols-3 sm:gap-3">
                {pp.assurances.map((a) => (
                  <li
                    key={a}
                    className="border-l-2 border-solar bg-paper px-3 py-2.5 text-[12.5px] leading-snug text-ink/75"
                  >
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-[14px] text-ink/70">
                {pp.categoryLabel}{" "}
                <Link
                  href={`/escala/${product.tier}`}
                  className="font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-solar"
                >
                  {tierName}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* description */}
      <section className="bg-paper">
        <div className="wrap grid gap-12 py-20 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-stone">{pp.descriptionEyebrow}</p>
            <h2 className="display-narrow mt-5 text-[30px] font-[700] leading-tight">
              {pp.includesHeading}
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-ink/70">
              {product.short}
            </p>
          </div>
          <div className="lg:col-span-8">
            <ol className="border-t border-ink">
              {product.features.map((f, i) => (
                <li
                  key={f}
                  className="reveal flex items-baseline gap-6 border-b border-ink/12 py-5"
                >
                  <span className="font-mono text-[11px] text-solar-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[17px]">{f}</span>
                </li>
              ))}
            </ol>
            <div className="reveal mt-10 flex flex-col gap-4 border border-ink bg-solar p-7 shadow-[8px_8px_0_0_var(--ink)] sm:flex-row sm:items-center sm:gap-8">
              <p className="eyebrow shrink-0 text-ink/70">
                {pp.purposeEyebrow}
              </p>
              <p className="display-narrow text-[22px] font-[650] leading-snug text-ink">
                {product.purpose}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* related */}
      {related.length > 0 && (
        <section className="border-t border-ink/12 bg-bone">
          <div className="wrap py-20 md:py-24">
            <div className="flex items-end justify-between gap-6">
              <h2 className="display text-[clamp(2rem,4vw,3.2rem)] font-[780]">
                {pp.relatedHeading}
              </h2>
              <Link
                href={`/escala/${product.tier}`}
                className="link-u hidden text-[15px] font-medium sm:inline"
              >
                {pp.viewTier(tierName)}
              </Link>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} className="reveal" />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}