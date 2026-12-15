"use client";

import { Label } from "@/components/ui/label";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

export function Field({
  id,
  label,
  error,
  hint,
  required,
  optional,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const { t } = useI18n();

  return (
    <div className={cn("flex flex-col gap-2.5", className)} data-field={id}>
      <div className="flex items-baseline justify-between gap-3">
        <Label htmlFor={id}>
          {label}
          {required && <span className="ml-1 text-solar-deep">*</span>}
        </Label>
        {optional && (
          <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-stone/70">
            {t.common.optional}
          </span>
        )}
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} className="flex items-center gap-1.5 text-[12.5px] text-destructive" role="alert">
          <span className="font-mono">!</span> {error}
        </p>
      ) : hint ? (
        <p className="text-[12.5px] text-stone">{hint}</p>
      ) : null}
    </div>
  );
}

export function FormSection({
  step,
  title,
  description,
  children,
  className,
}: {
  step: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <fieldset className={cn("border-t border-ink pt-7", className)}>
      <legend className="sr-only">{title}</legend>
      <div className="mb-7 flex items-start gap-5">
        <span className="grid h-9 w-9 shrink-0 place-content-center rounded-full bg-ink font-mono text-[11px] text-solar">
          {step}
        </span>
        <div>
          <h2 className="display-narrow text-[24px] font-[700] leading-tight">{title}</h2>
          {description && <p className="mt-1.5 text-[14.5px] text-ink/60">{description}</p>}
        </div>
      </div>
      {children}
    </fieldset>
  );
}