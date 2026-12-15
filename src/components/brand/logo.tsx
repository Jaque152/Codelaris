import { cn } from "@/lib/utils";

/**
 * Codelaris mark — a solar disc carved into a "C" with a blinking code cursor.
 */
export function LogoMark({
  className,
  animated = true,
  tone = "default",
}: {
  className?: string;
  animated?: boolean;
  tone?: "default" | "inverse";
}) {
  const carve = tone === "inverse" ? "var(--bone)" : "var(--ink)";
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("shrink-0", className)}
      aria-hidden="true"
      role="img"
    >
      <circle cx="20" cy="20" r="20" fill="var(--solar)" />
      <path
        d="M27.2 13.6A9.6 9.6 0 1 0 27.2 26.4"
        fill="none"
        stroke={carve}
        strokeWidth="4.4"
      />
      <rect
        x="24.6"
        y="17.6"
        width="6.4"
        height="4.8"
        fill={carve}
        className={animated ? "animate-blink" : undefined}
      />
    </svg>
  );
}

export function Logo({
  className,
  markClassName,
  tone = "default",
  showDomain = false,
}: {
  className?: string;
  markClassName?: string;
  tone?: "default" | "inverse";
  showDomain?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5",
        tone === "inverse" ? "text-bone" : "text-ink",
        className,
      )}
    >
      <LogoMark className={cn("h-8 w-8", markClassName)} />
      <span className="flex flex-col leading-none">
        <span className="display text-[19px] font-[750] lowercase tracking-[-0.045em]">
          codelaris
        </span>
        {showDomain && (
          <span className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.22em] opacity-60">
            .com.mx
          </span>
        )}
      </span>
    </span>
  );
}
