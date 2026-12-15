"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CartProvider } from "@/components/cart/cart-provider";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Toaster } from "@/components/ui/sonner";
import { LanguageProvider, useI18n } from "@/i18n/context";

function ClientShell({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();

  return (
    <CartProvider>
      <a
        href="#main"
        className="sr-only z-[120] bg-solar px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.common.skipToContent}
      </a>
      <SiteHeader />
      <main id="main" className="min-h-[60vh]">
        {children}
      </main>
      <SiteFooter />
      <CartDrawer />
      <Toaster />
    </CartProvider>
  );
}

export default function ClientBody({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Remove any extension-added classes during hydration
  useEffect(() => {
    document.body.className = "antialiased";
  }, []);

  // Scroll-reveal for elements with .reveal
  useEffect(() => {
    const getPending = () =>
      Array.from(
        document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)"),
      );

    if (!("IntersectionObserver" in window)) {
      for (const element of getPending()) element.classList.add("is-in");
      return;
    }

    const observed = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );

    const scan = () => {
      for (const element of getPending()) {
        if (!observed.has(element)) {
          observed.add(element);
          observer.observe(element);
        }
      }
    };
    scan();

    // pick up elements rendered later (filters, client-only content)
    let raf = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <LanguageProvider>
      <ClientShell>{children}</ClientShell>
    </LanguageProvider>
  );
}