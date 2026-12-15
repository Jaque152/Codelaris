"use client";

import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/cart-provider";
import { DuoImage, Price, TierTag } from "@/components/shop/bits";
import { useI18n } from "@/i18n/context";
import { localizeProduct } from "@/i18n/helpers";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  className,
  index,
}: {
  product: Product;
  className?: string;
  index?: number;
}) {
  const { t } = useI18n();
  const { add } = useCart();
  const localized = localizeProduct(product, t);
  const tierName = t.tiers[product.tier]?.name ?? "";
  const href = `/producto/${product.slug}`;

  return (
    <article
      className={cn(
        "group relative flex flex-col border border-ink/15 bg-paper transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[8px_8px_0_0_var(--ink)]",
        className,
      )}
    >
      <Link href={href} className="relative block" tabIndex={-1} aria-hidden="true">
        <DuoImage
          src={product.image}
          alt=""
          className="aspect-[4/3] w-full border-b border-ink/15"
        />
        <TierTag name={tierName} className="absolute left-4 top-4 z-10" />
        {typeof index === "number" && (
          <span className="absolute right-4 top-4 z-10 font-mono text-[10.5px] text-bone/90">
            /{String(index + 1).padStart(2, "0")}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="display-narrow text-[21px] font-[700] leading-[1.15]">
          <Link
            href={href}
            className="after:absolute after:inset-0 after:z-0 hover:text-solar-deep"
          >
            {localized.name}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-[14.5px] leading-relaxed text-ink/65">
          {localized.short}
        </p>
        <div className="mt-auto pt-6">
          <Price value={product.price} />
          <div className="relative z-10 mt-5 flex items-center gap-2">
            <Button
              size="sm"
              className="flex-1"
              onClick={() => add(product.slug)}
              aria-label={t.shop.hireAria(localized.name)}
            >
              <Plus /> {t.shop.hire}
            </Button>
            <Button
              asChild
              size="sm"
              variant="outline"
              className="px-3"
              aria-label={t.shop.detailAria(localized.name)}
            >
              <Link href={href}>
                {t.shop.detail} <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}