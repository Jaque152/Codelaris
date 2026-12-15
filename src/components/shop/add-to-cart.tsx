"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart/cart-provider";
import { QtyStepper } from "@/components/shop/bits";
import { useI18n } from "@/i18n/context";

export function AddToCart({ slug, name }: { slug: string; name: string }) {
  const { t } = useI18n();
  const { add, lines } = useCart();
  const [qty, setQty] = useState(1);
  const inCart = lines.find((l) => l.slug === slug);
  const localizedName = t.products[slug]?.name ?? name;

  return (
    <div>
      <div className="flex flex-wrap items-stretch gap-3">
        <QtyStepper
          value={qty}
          onChange={setQty}
          label={t.shop.qtyAria(localizedName)}
        />
        <Button
          size="default"
          className="min-w-[220px] flex-1 sm:flex-none"
          onClick={() => add(slug, qty)}
        >
          {t.shop.addToCart}
          <ArrowRight className="transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </div>
      {inCart && (
        <p className="mt-4 flex items-center gap-2 text-[14px] text-ink/70">
          <span className="grid h-5 w-5 place-content-center rounded-full bg-ink text-solar">
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
          {inCart.qty} {t.shop.inCartSuffix}{" "}
          <Link
            href="/checkout"
            className="font-medium text-ink underline decoration-solar decoration-2 underline-offset-4"
          >
            {t.cart.checkout}
          </Link>
        </p>
      )}
    </div>
  );
}