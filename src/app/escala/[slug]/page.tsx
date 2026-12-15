import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TierView } from "@/components/pages/tier-view";
import { getTier, tiers } from "@/lib/products";

export function generateStaticParams() {
  return tiers.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tier = getTier(slug);
  if (!tier) return {};
  return { title: `Escala ${tier.name}`, description: tier.description };
}

export default async function TierPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tier = getTier(slug);
  if (!tier) notFound();
  return <TierView rawTier={tier} />;
}