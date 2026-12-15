import type { Product, Tier } from "@/lib/products";
import type { Dictionary } from "./types";

export function localizeTier(tier: Tier, t: Dictionary): Tier {
  const copy = t.tiers[tier.slug];
  if (!copy) return tier;
  return {
    ...tier,
    name: copy.name,
    title: copy.title,
    description: copy.description,
    long: copy.long,
  };
}

export function localizeProduct(product: Product, t: Dictionary): Product {
  const copy = t.products[product.slug];
  if (!copy) return product;
  return {
    ...product,
    name: copy.name,
    short: copy.short,
    features: copy.features,
    purpose: copy.purpose,
  };
}