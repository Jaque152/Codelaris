import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-[2px] border border-ink/20 bg-paper px-4 py-2 text-[15px] text-ink transition-[border-color,box-shadow] duration-150 placeholder:text-stone/70 hover:border-ink/40 focus-visible:border-ink focus-visible:shadow-[4px_4px_0_0_var(--solar)] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive aria-[invalid=true]:shadow-[4px_4px_0_0_hsl(var(--destructive)/0.25)] file:border-0 file:bg-transparent file:text-sm file:font-medium",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
