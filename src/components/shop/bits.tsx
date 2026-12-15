"use client";

import { Minus, Plus } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { formatMXN } from "@/lib/site";
import { cn } from "@/lib/utils";

export function DuoImage({
  src,
  alt,
  className,
  imgClassName,
  hover = true,
  tone,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  hover?: boolean;
  tone?: "solar" | "ink";
  eager?: boolean;
}) {
  return (
    <div
      className={cn(
        "duo",
        hover && "duo-hover",
        tone === "solar" && "duo-solar",
        tone === "ink" && "duo-ink",
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </div>
  );
}

export function Price({
  value,
  className,
  size = "md",
  tone = "default",
}: {
  value: number;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  tone?: "default" | "inverse";
}) {
  const { t } = useI18n();
  const sizes = {
    sm: "text-[17px]",
    md: "text-[22px]",
    lg: "text-[30px]",
    xl: "text-[clamp(2.4rem,5vw,3.6rem)]",
  } as const;
  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span
        className={cn(
          "display font-[700] tabular-nums tracking-[-0.04em]",
          sizes[size],
        )}
      >
        {formatMXN(value)}
      </span>
      <span
        className={cn(
          "font-mono text-[9.5px] uppercase tracking-[0.14em]",
          tone === "inverse" ? "text-bone/55" : "text-stone",
        )}
      >
        {t.shop.priceSuffix}
      </span>
    </span>
  );
}

export function QtyStepper({
  value,
  onChange,
  min = 1,
  max = 20,
  size = "md",
  label,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  label?: string;
}) {
  const { t } = useI18n();
  const resolvedLabel = label ?? t.shop.qtyDefaultLabel;
  const h = size === "sm" ? "h-9" : "h-12";
  const w = size === "sm" ? "w-8" : "w-11";

  return (
    <div
      className={cn(
        "inline-flex items-stretch rounded-[2px] border border-ink/25 bg-paper",
        h,
      )}
      role="group"
      aria-label={resolvedLabel}
    >
      <button
        type="button"
        className={cn(
          "grid place-content-center text-ink transition-colors hover:bg-ink hover:text-bone disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink",
          w,
        )}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={t.shop.qtyDecrease}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <input
        type="number"
        inputMode="numeric"
        className="w-10 border-x border-ink/15 bg-transparent text-center font-mono text-[13px] tabular-nums text-ink outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        value={value}
        min={min}
        max={max}
        aria-label={resolvedLabel}
        onChange={(e) => {
          const n = Number.parseInt(e.target.value, 10);
          if (!Number.isNaN(n)) onChange(Math.min(max, Math.max(min, n)));
        }}
      />
      <button
        type="button"
        className={cn(
          "grid place-content-center text-ink transition-colors hover:bg-ink hover:text-bone disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink",
          w,
        )}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={t.shop.qtyIncrease}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export function TierTag({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1.5 font-mono text-[9.5px] uppercase leading-none tracking-[0.14em] text-bone",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-solar" />
      {name}
    </span>
  );
}