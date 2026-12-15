"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DuoImage } from "@/components/shop/bits";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

export function Features() {
  const { t } = useI18n();
  const feat = t.home.features;

  return (
    <section aria-labelledby="features-h" className="bg-bone">
      <h2 id="features-h" className="sr-only">
        {feat.srHeading}
      </h2>
      <div className="wrap space-y-28 py-24 md:space-y-36 md:py-32">
        {feat.items.map((f, i) => {
          const reverse = i % 2 === 1;
          return (
            <article
              key={f.fig}
              className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <figure
                className={cn(
                  "reveal relative lg:col-span-7",
                  reverse && "lg:order-2",
                )}
              >
                <div className="group relative">
                  <DuoImage
                    src={f.image}
                    alt={f.caption}
                    className="aspect-[16/10] w-full rounded-[2px] border border-ink"
                  />
                  {/* corner ticks */}
                  <span
                    className="absolute -left-2 -top-2 h-4 w-4 border-l-2 border-t-2 border-solar"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 border-solar"
                    aria-hidden="true"
                  />
                  {f.chip && (
                    <div className="absolute -top-7 right-5 z-10 bg-solar px-5 py-4 text-ink shadow-[6px_6px_0_0_var(--ink)] sm:right-8">
                      <p className="eyebrow text-ink/70">{f.chip.eyebrow}</p>
                      <p className="display-narrow mt-2 text-[22px] font-[700]">
                        {f.chip.title}
                      </p>
                    </div>
                  )}
                </div>
                <figcaption className="mt-4 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-stone">
                  <span>{f.fig}</span>
                  <span>{f.caption}</span>
                </figcaption>
              </figure>

              <div className={cn("lg:col-span-5", reverse && "lg:order-1")}>
                <p className="eyebrow reveal flex items-center gap-3 text-stone">
                  <span className="font-mono text-solar">0{i + 1}</span>
                  <span className="h-px w-6 bg-ink/30" />
                  {f.eyebrow}
                </p>
                <h3 className="display reveal mt-6 text-[clamp(2rem,3.6vw,3rem)] font-[750] text-balance">
                  {f.title}
                </h3>
                <p className="reveal mt-6 text-[17px] leading-[1.65] text-ink/70">
                  {f.body}
                </p>
                <ul className="reveal mt-8 divide-y divide-ink/10 border-y border-ink/10">
                  {f.ticks.map((tick) => (
                    <li
                      key={tick}
                      className="flex items-center gap-4 py-3.5 text-[15px]"
                    >
                      <span
                        className="grid h-5 w-5 place-content-center bg-ink text-solar"
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 12 12"
                          className="h-3 w-3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M2.5 6.2 5 8.5l4.5-5" />
                        </svg>
                      </span>
                      {tick}
                    </li>
                  ))}
                </ul>
                <Link
                  href={f.href}
                  className="reveal group mt-8 inline-flex items-center gap-2 text-[15px] font-medium"
                >
                  <span className="link-u">{f.cta}</span>
                  <ArrowRight className="h-4 w-4 text-solar transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}