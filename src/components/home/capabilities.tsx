"use client";

import { useI18n } from "@/i18n/context";

export function ChannelMarquee() {
  const { t } = useI18n();
  const channels = t.home.capabilities.channels;
  const row = [...channels, ...channels];

  return (
    <div className="relative overflow-hidden border-b border-ink bg-ink py-4 text-bone">
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {row.map((c, i) => (
          <span
            key={`${c}-${i}`}
            className="flex items-center gap-10 font-mono text-[12px] uppercase tracking-[0.16em]"
          >
            <span className={i % 3 === 0 ? "text-phosphor" : "text-bone/80"}>
              {c}
            </span>
            <span className="text-solar" aria-hidden="true">
              ✶
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Capabilities() {
  const { t } = useI18n();
  const cap = t.home.capabilities;

  return (
    <section className="relative overflow-hidden bg-forest text-bone">
      <div className="grid-lines pointer-events-none absolute inset-0 text-bone/50 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
      <div className="wrap relative grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow reveal text-phosphor">{cap.eyebrow}</p>
            <h2 className="display reveal mt-6 text-[clamp(2.2rem,4.4vw,3.8rem)] font-[750]">
              {cap.title}
            </h2>
            <p className="reveal mt-7 max-w-md text-[17px] leading-[1.65] text-bone/70">
              {cap.body}
            </p>
            <pre className="reveal mt-10 hidden w-fit rounded-[2px] border border-bone/10 bg-ink/40 px-5 py-4 font-mono text-[11.5px] leading-[1.9] text-bone/60 lg:block">
              <span className="text-phosphor">agent</span>
              {"\n  ."}
              <span className="text-bone">respond</span>
              {"()\n  ."}
              <span className="text-bone">capture</span>
              {"()\n  ."}
              <span className="text-bone">qualify</span>
              {"()\n  ."}
              <span className="text-solar">close</span>
              {"() "}
              <span className="text-bone/35">{cap.codeComment}</span>
            </pre>
          </div>
        </div>

        <ol className="border-t border-bone/15 lg:col-span-7">
          {cap.items.map((c) => (
            <li
              key={c.ix}
              className="reveal group grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-b border-bone/15 py-10 sm:gap-x-10 md:py-12"
            >
              <span className="display outline-num text-[64px] font-[800] leading-[0.8] text-solar transition-colors duration-500 group-hover:text-solar sm:text-[88px] [-webkit-text-stroke-color:var(--solar)] group-hover:[-webkit-text-fill-color:var(--solar)]">
                {c.ix}
              </span>
              <div className="pt-1">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="display-narrow text-[28px] font-[700] sm:text-[34px]">
                    {c.title}
                  </h3>
                  <span className="font-mono text-[11px] text-phosphor/70">
                    {c.tag}
                  </span>
                </div>
                <p className="mt-3 max-w-md text-[16px] leading-[1.65] text-bone/65">
                  {c.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}