"use client";

import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { ProductCard } from "@/components/shop/product-card";
import { useI18n } from "@/i18n/context";
import { localizeTier } from "@/i18n/helpers";
import { type Tier, productsByTier, tiers } from "@/lib/products";
import { formatMXN, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function TierView({ rawTier }: { rawTier: Tier }) {
  const { t } = useI18n();
  const tier = localizeTier(rawTier, t);
  const pt = t.pages.tier;
  const list = productsByTier(tier.slug);
  const min = Math.min(...list.map((p) => p.price));
  const max = Math.max(...list.map((p) => p.price));

  return (
    <>
      <PageHeader
        tone="dark"
        crumbs={[
          { label: site.name, href: "/" },
          { label: pt.catalogCrumb, href: "/catalogo" },
          { label: `${pt.tierPrefix} ${tier.name}` },
        ]}
        title={
          <>
            <span className="align-top font-mono text-[0.32em] font-normal tracking-normal text-phosphor">
              {tier.index}
            </span>{" "}
            {tier.title}
          </>
        }
        lead={tier.long}
      >
        <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-4 font-mono text-[11px] uppercase tracking-[0.14em] text-bone/55">
          <div>
            <dt>{pt.agentsStat}</dt>
            <dd className="mt-2 text-[18px] text-bone">{list.length}</dd>
          </div>
          <div>
            <dt>{pt.fromStat}</dt>
            <dd className="mt-2 text-[18px] text-bone">{formatMXN(min)}</dd>
          </div>
          <div>
            <dt>{pt.toStat}</dt>
            <dd className="mt-2 text-[18px] text-bone">{formatMXN(max)}</dd>
          </div>
        </dl>
      </PageHeader>

      <section className="bg-bone">
        <div className="wrap py-14 md:py-20">
          <div className="mb-10 flex flex-wrap gap-2">
            {tiers.map((item) => (
              <Link
                key={item.slug}
                href={`/escala/${item.slug}`}
                className={cn(
                  "rounded-full border px-4 py-2 text-[13.5px] transition-colors",
                  item.slug === tier.slug
                    ? "border-ink bg-ink text-bone"
                    : "border-ink/15 text-ink/75 hover:border-ink hover:text-ink",
                )}
              >
                {t.tiers[item.slug].name}
              </Link>
            ))}
            <Link
              href="/catalogo"
              className="rounded-full border border-ink/15 px-4 py-2 text-[13.5px] text-ink/75 transition-colors hover:border-ink hover:text-ink"
            >
              {pt.viewAll}
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <ProductCard
                key={p.slug}
                product={p}
                index={i}
                className="reveal"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}