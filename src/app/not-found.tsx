"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/context";

export default function NotFound() {
  const { t } = useI18n();
  const nf = t.notFound;

  return (
    <section className="relative overflow-hidden bg-bone">
      <div className="grid-lines pointer-events-none absolute inset-0 text-ink [mask-image:radial-gradient(circle,black,transparent_70%)]" />
      <div className="wrap relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <div className="relative">
          <div className="sun h-48 w-48 sm:h-64 sm:w-64" aria-hidden="true" />
          <span className="display absolute inset-0 grid place-content-center text-[64px] font-[800] text-ink sm:text-[88px]">
            404
          </span>
        </div>
        <p className="mt-10 font-mono text-[12px] text-stone">
          <span className="text-solar-deep">{nf.errorPrefix}</span>
          {nf.errorLabel}
          <span className="ml-1 inline-block h-3.5 w-2 animate-blink bg-ink align-middle" />
        </p>
        <h1 className="display mt-5 text-[clamp(2rem,4.4vw,3.4rem)] font-[780]">
          {nf.title}
        </h1>
        <p className="mt-4 max-w-md text-ink/65">{nf.body}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">
              {nf.homeCta} <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/catalogo">{nf.catalogCta}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}