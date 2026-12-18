"use client";

import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

export function VisaBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-grid h-7 w-11 place-content-center rounded-[3px] bg-white",
        className,
      )}
      title="Visa"
    >
      <span
        className="font-sans text-[12px] font-extrabold italic tracking-[-0.02em] text-[#1A1F71]"
        aria-label="Visa"
      >
        VISA
      </span>
    </span>
  );
}

export function MastercardBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-grid h-7 w-11 place-content-center rounded-[3px] bg-white",
        className,
      )}
      title="Mastercard"
    >
      <svg viewBox="0 0 32 20" className="h-4 w-auto" aria-label="Mastercard" role="img">
        <circle cx="11" cy="10" r="8" fill="#EB001B" />
        <circle cx="21" cy="10" r="8" fill="#F79E1B" />
        <path d="M16 3.8a8 8 0 0 1 0 12.4 8 8 0 0 1 0-12.4Z" fill="#FF5F00" />
      </svg>
    </span>
  );
}


export function EtominBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-8 items-center justify-center rounded-md bg-white px-2.5",
        className,
      )}
      title="Etomin"
    >
      <img
        src="/images/etomin_logo.svg"
        alt="Etomin"
        className="h-4 w-auto object-contain"
      />
    </span>
  );
}

export function EtominSecureBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-8 items-center justify-center rounded-md bg-white px-2",
        className,
      )}
      title="Secure Payment"
    >
      <img
        src="/images/etomin_secbadge.svg"
        alt="Secure Payment"
        className="h-5 w-auto object-contain"
      />
    </span>
  );
}
