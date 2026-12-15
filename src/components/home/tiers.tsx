"use client";

import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { useI18n } from "@/i18n/context";
import { localizeProduct, localizeTier } from "@/i18n/helpers";
import { productsByTier, tiers } from "@/lib/products";
import { formatMXN } from "@/lib/site";
import { cn } from "@/lib/utils";

export function TiersSection() {
  const { add } = useCart();
  const { t } = useI18n();
  const ts = t.home.tiersSection;

  return (
    <section className="border-t border-ink/12 bg-bone-2/70">
      <div className="wrap py-24 md:py-32">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow reveal text-stone">{ts.eyebrow}</p>
            <h2 className="display reveal mt-6 text-[clamp(2.4rem,5.6vw,4.8rem)] font-[780]">
              {ts.titleLine1}
              <br />
              <span className="text-solar">{ts.titleHighlight}</span>{" "}
              {ts.titleLine2End}
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="reveal group inline-flex items-center gap-3 self-start border-b border-ink pb-1.5 text-[15px] font-medium md:self-auto"
          >
            {ts.viewAll}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3 lg:gap-0">
          {tiers.map((rawTier, idx) => {
            const tier = localizeTier(rawTier, t);
            const featured = idx === 1;
            const list = productsByTier(tier.slug).map((p) =>
              localizeProduct(p, t),
            );
            return (
              <article
                key={tier.slug}
                className={cn(
                  "reveal relative flex flex-col border border-ink p-7 sm:p-9",
                  featured
                    ? "z-10 bg-forest text-bone lg:-my-6 lg:py-14 lg:shadow-[12px_12px_0_0_var(--solar)]"
                    : "bg-paper text-ink",
                  idx === 0 && "lg:border-r-0",
                  idx === 2 && "lg:border-l-0",
                )}
                style={{ transitionDelay: `${idx * 90}ms` }}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={cn(
                      "eyebrow",
                      featured ? "text-phosphor" : "text-stone",
                    )}
                  >
                    {tier.name}
                  </span>
                  <span
                    className={cn(
                      "display text-[54px] font-[800] leading-[0.75]",
                      featured ? "text-solar" : "outline-num text-ink/25",
                    )}
                  >
                    {tier.index}
                  </span>
                </div>
                <h3 className="display-narrow mt-8 text-[26px] font-[700] leading-tight">
                  {tier.title}
                </h3>
                <p
                  className={cn(
                    "mt-3 text-[15px] leading-relaxed",
                    featured ? "text-bone/65" : "text-ink/65",
                  )}
                >
                  {tier.description}
                </p>

                <ul
                  className={cn(
                    "mt-8 flex-1 border-t",
                    featured ? "border-bone/15" : "border-ink/12",
                  )}
                >
                  {list.map((p) => (
                    <li
                      key={p.slug}
                      className={cn(
                        "group/row flex items-center gap-3 border-b py-3.5",
                        featured ? "border-bone/15" : "border-ink/12",
                      )}
                    >
                      <Link
                        href={`/producto/${p.slug}`}
                        className="flex min-w-0 flex-1 items-baseline justify-between gap-4"
                      >
                        <span
                          className={cn(
                            "text-[14.5px] leading-snug transition-colors",
                            featured
                              ? "text-bone/85 group-hover/row:text-bone"
                              : "text-ink/80 group-hover/row:text-ink",
                          )}
                        >
                          {p.name}
                        </span>
                        <span
                          className={cn(
                            "shrink-0 font-mono text-[12px] tabular-nums",
                            featured ? "text-phosphor" : "text-ink",
                          )}
                        >
                          {formatMXN(p.price)}
                        </span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => add(p.slug, 1, { openDrawer: false })}
                        className={cn(
                          "grid h-7 w-7 shrink-0 place-content-center rounded-full border transition-colors",
                          featured
                            ? "border-bone/25 text-bone hover:border-solar hover:bg-solar hover:text-ink"
                            : "border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-bone",
                        )}
                        aria-label={ts.addAria(p.name)}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/escala/${tier.slug}`}
                  className={cn(
                    "group mt-8 inline-flex items-center gap-2 text-[14px] font-medium",
                    featured ? "text-solar" : "text-ink",
                  )}
                >
                  <span className="link-u">{ts.viewTier(tier.name)}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}