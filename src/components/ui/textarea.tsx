import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[140px] w-full resize-y rounded-[2px] border border-ink/20 bg-paper px-4 py-3 text-[15px] leading-relaxed text-ink transition-[border-color,box-shadow] duration-150 placeholder:text-stone/70 hover:border-ink/40 focus-visible:border-ink focus-visible:shadow-[4px_4px_0_0_var(--solar)] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive",
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
