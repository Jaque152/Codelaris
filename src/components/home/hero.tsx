"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatDemo } from "@/components/home/chat-demo";
import { useI18n } from "@/i18n/context";

const statCell = [
  "",
  "border-l pl-6 md:pl-8",
  "border-t md:border-l md:border-t-0 md:pl-8",
  "border-l border-t pl-6 md:border-t-0 md:pl-8",
];

export function Hero() {
  const { t } = useI18n();
  const h = t.home.hero;

  return (
    <section className="relative overflow-hidden border-b border-ink/12">
      <div className="grid-lines pointer-events-none absolute inset-0 text-ink [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

      <div className="wrap relative grid gap-14 pb-16 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-20">
        {/* copy */}
        <div className="lg:col-span-7">
          <p className="eyebrow flex animate-fade-up items-center gap-3 text-stone">
            <span className="inline-block h-px w-8 bg-solar" />
            {h.eyebrow}
          </p>
          <h1 className="display mt-8 animate-fade-up text-[clamp(2.75rem,7.4vw,6.6rem)] font-[780] text-ink [animation-delay:80ms]">
            {h.headlineBefore}{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10">{h.headlineHighlight}</span>
              <span
                className="absolute inset-x-[-0.06em] bottom-[0.08em] z-0 h-[0.32em] origin-left animate-draw bg-solar [animation-delay:650ms]"
                aria-hidden="true"
              />
            </span>
            <span className="text-solar">.</span>
          </h1>
          <p className="mt-8 max-w-[34rem] animate-fade-up text-[17px] leading-[1.6] text-ink/75 [animation-delay:160ms] md:text-[18px]">
            {h.lead}
          </p>
        </div>

        {/* visual */}
        <div className="relative min-h-[440px] lg:col-span-5 lg:min-h-[560px]">
          <div
            className="sun absolute right-[-14%] top-[-4%] h-[min(110vw,560px)] w-[min(110vw,560px)] animate-sun-rise sm:right-[-6%] lg:right-[-28%]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-[4%] top-[6%] hidden h-[380px] w-[380px] animate-spin-slow rounded-full border border-dashed border-ink/25 lg:block"
            aria-hidden="true"
          />
          <div className="relative z-10 ml-auto max-w-[420px] animate-fade-up pt-24 [animation-delay:420ms] lg:mr-6 lg:pt-36">
            <ChatDemo />
            <p className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
              <span className="text-solar">●</span> {h.demoCaption}
            </p>
          </div>
        </div>
      </div>

      {/* stats rail */}
      <div className="relative border-t border-ink/12 bg-bone/70 backdrop-blur-sm">
        <dl className="wrap grid grid-cols-2 md:grid-cols-2">
          {h.stats.map((s, i) => (
            <div
              key={s.k}
              className={`flex flex-col gap-2 border-ink/12 py-6 ${statCell[i]}`}
            >
              <dt className="order-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                {s.v}
              </dt>
              <dd className="display order-1 text-[30px] font-[750] text-ink md:text-[36px]">
                {s.k}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}