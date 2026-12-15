"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/context";

export function CtaBand() {
  const { t } = useI18n();
  const cta = t.home.ctaBand;

  return (
    <section className="relative overflow-hidden border-t border-ink bg-solar text-ink">
      {/* concentric rings */}
      <div
        className="pointer-events-none absolute right-[-20vmin] top-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/20"
            style={{ width: `${n * 18}vmin`, height: `${n * 18}vmin` }}
          />
        ))}
        <span className="absolute left-1/2 top-1/2 h-[14vmin] w-[14vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
      </div>

      <div className="wrap relative py-24 md:py-32">
        <p className="eyebrow reveal flex items-center gap-3">
          <span className="inline-block h-2 w-2 animate-blink bg-ink" />
          {cta.eyebrow}
        </p>
        <h2 className="display reveal mt-8 max-w-[15ch] text-[clamp(2.6rem,6.6vw,5.8rem)] font-[800]">
          {cta.title}
        </h2>
        <p className="reveal mt-8 max-w-lg text-[18px] leading-relaxed text-ink/80">
          {cta.body}
        </p>
        <div className="reveal mt-10 flex flex-wrap gap-3">
          <Button
            asChild
            size="lg"
            variant="ink"
            className="hover:bg-bone hover:text-ink"
          >
            <Link href="/catalogo">
              {cta.primaryCta}
              <ArrowRight className="transition-transform group-hover/btn:translate-x-1" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-ink hover:bg-ink"
          >
            <Link href="/contacto">{cta.secondaryCta}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}