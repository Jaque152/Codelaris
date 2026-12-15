"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  href?: string;
}

export function PageHeader({
  crumbs,
  title,
  lead,
  children,
  tone = "light",
  sun = true,
  className,
}: {
  crumbs?: Crumb[];
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  tone?: "light" | "dark";
  sun?: boolean;
  className?: string;
}) {
  const { t } = useI18n();
  const dark = tone === "dark";

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b",
        dark ? "border-ink bg-forest text-bone" : "border-ink/12 bg-bone text-ink",
        className,
      )}
    >
      <div
        className={cn(
          "grid-lines pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]",
          dark ? "text-bone/50" : "text-ink",
        )}
      />
      {sun && (
        <div
          className="sun pointer-events-none absolute -right-[12vmin] -top-[18vmin] h-[58vmin] max-h-[520px] w-[58vmin] max-w-[520px] animate-sun-rise opacity-95"
          aria-hidden="true"
        />
      )}
      <div className="wrap relative py-14 md:py-20">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label={t.common.breadcrumbAria} className="animate-fade-up">
            <ol className={cn("eyebrow flex flex-wrap items-center gap-2", dark ? "text-bone/55" : "text-stone")}>
              {crumbs.map((c, i) => (
                <li key={`${c.label}-${i}`} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="link-u hover:text-current">
                      {c.label}
                    </Link>
                  ) : (
                    <span className={dark ? "text-bone" : "text-ink"}>{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <span className="text-solar">/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="display mt-7 max-w-[18ch] animate-fade-up text-[clamp(2.5rem,6.4vw,5.4rem)] font-[780] [animation-delay:80ms]">
          {title}
        </h1>
        {lead && (
          <p
            className={cn(
              "mt-6 max-w-[38rem] animate-fade-up text-[17px] leading-[1.6] [animation-delay:160ms]",
              dark ? "text-bone/70" : "text-ink/70",
            )}
          >
            {lead}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}