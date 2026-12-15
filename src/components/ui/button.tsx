import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-[2px] font-medium tracking-[-0.005em] transition-[background-color,color,box-shadow,transform,border-color] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar focus-visible:ring-offset-2 focus-visible:ring-offset-bone active:translate-y-px disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-solar text-ink shadow-[inset_0_-2px_0_0_rgba(0,0,0,0.14)] hover:bg-ink hover:text-bone",
        ink: "bg-ink text-bone hover:bg-solar hover:text-ink",
        bone: "bg-bone text-ink hover:bg-solar hover:text-ink",
        outline:
          "border border-ink/80 bg-transparent text-ink hover:bg-ink hover:text-bone",
        "outline-light":
          "border border-bone/40 bg-transparent text-bone hover:border-bone hover:bg-bone hover:text-ink",
        ghost: "text-ink hover:bg-ink/[0.06]",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        link: "h-auto px-0 text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-solar",
      },
      size: {
        default: "h-12 px-6 text-[15px]",
        sm: "h-9 px-4 text-[13px]",
        lg: "h-14 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
