"use client";

import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      position="bottom-left"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast !rounded-[2px] !border !border-ink !bg-ink !text-bone !shadow-[6px_6px_0_0_var(--solar)] !font-sans",
          title: "!text-[14px] !font-semibold",
          description: "!text-bone/70 !text-[13px]",
          actionButton: "!bg-solar !text-ink !rounded-[2px]",
          cancelButton: "!bg-bone/10 !text-bone",
          icon: "!text-solar",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
