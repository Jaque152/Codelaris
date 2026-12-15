"use client";

import { Globe } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  tone?: "default" | "inverse";
  className?: string;
}

export function LanguageToggle({
  tone = "default",
  className,
}: LanguageToggleProps) {
  const { locale, setLocale, t } = useI18n();
  const isEn = locale === "en";
  const inverse = tone === "inverse";

  return (
    <div
      role="group"
      aria-label={t.common.languageSwitchAria}
      className={cn(
        "relative inline-flex h-10 items-center rounded-full border p-1 transition-colors",
        inverse
          ? "border-bone/20 bg-bone/[0.06] text-bone"
          : "border-ink/15 bg-bone text-ink",
        className,
      )}
    >
      {/* Indicador deslizante */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1 bottom-1 left-[30px] w-8 rounded-full bg-solar transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]",
          isEn ? "translate-x-8" : "translate-x-0",
        )}
      />

      <span
        aria-hidden="true"
        className={cn(
          "relative z-10 grid h-7 w-6 place-items-center pl-1",
          inverse ? "text-bone/60" : "text-ink/55",
        )}
      >
        <Globe className="h-3.5 w-3.5" />
      </span>

      <button
        type="button"
        onClick={() => setLocale("es")}
        aria-pressed={!isEn}
        aria-label={t.common.switchToEs}
        className={cn(
          "relative z-10 grid h-7 w-8 place-items-center rounded-full font-mono text-[11px] font-semibold tracking-[0.06em] transition-colors",
          !isEn
            ? "text-ink"
            : inverse
              ? "text-bone/65 hover:text-bone"
              : "text-ink/55 hover:text-ink",
        )}
      >
        ES
      </button>

      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={isEn}
        aria-label={t.common.switchToEn}
        className={cn(
          "relative z-10 grid h-7 w-8 place-items-center rounded-full font-mono text-[11px] font-semibold tracking-[0.06em] transition-colors",
          isEn
            ? "text-ink"
            : inverse
              ? "text-bone/65 hover:text-bone"
              : "text-ink/55 hover:text-ink",
        )}
      >
        EN
      </button>
    </div>
  );
}