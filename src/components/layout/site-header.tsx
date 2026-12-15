"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { Logo, LogoMark } from "@/components/brand/logo";
import { useCart } from "@/components/cart/cart-provider";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { useI18n } from "@/i18n/context";
import { tiers } from "@/lib/products";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, hydrated, setDrawerOpen, bumpKey } = useCart();

  const mainLinks = [
    { href: "/", label: t.header.nav.home },
    { href: "/catalogo", label: t.header.nav.catalog },
    { href: "/contacto", label: t.header.nav.contact },
    { href: "/carrito", label: t.header.nav.cart },
  ];

  const desktopLinks = [
    { href: "/catalogo", label: t.header.nav.catalog },
    { href: "/contacto", label: t.header.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close on navigation
  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname triggers close
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
          scrolled
            ? "border-ink/12 bg-bone/85 backdrop-blur-md"
            : "border-transparent bg-bone",
        )}
      >
        <div className="wrap grid h-[68px] grid-cols-[1fr_auto_1fr] items-center">
          {/* left */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className="group flex items-center gap-3 py-2 text-ink"
            >
              <span className="relative flex h-3 w-6 flex-col justify-between">
                <span className="h-[1.5px] w-full bg-current transition-all duration-300 group-hover:w-4" />
                <span className="h-[1.5px] w-4 bg-current transition-all duration-300 group-hover:w-full" />
              </span>
              <span className="eyebrow">{t.header.menuOpen}</span>
            </button>
            <nav
              className="ml-10 hidden items-center gap-7 lg:flex"
              aria-label={t.header.desktopNavLabel}
            >
              {desktopLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "link-u text-[14px] text-ink/75 transition-colors hover:text-ink",
                    pathname.startsWith(l.href) && "text-ink",
                  )}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* center */}
          <Link
            href="/"
            aria-label={t.common.brandHomeAria}
            className="justify-self-center"
          >
            <Logo />
          </Link>

          {/* right */}
          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <a
              href={`mailto:${site.email}`}
              className="link-u hidden font-mono text-[11px] tracking-[0.02em] text-ink/70 hover:text-ink xl:inline"
            >
              {site.email}
            </a>
            <LanguageToggle />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="group relative flex h-10 items-center gap-2.5 rounded-full border border-ink/15 pl-3.5 pr-1.5 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bone"
              aria-label={t.header.cartAriaLabel(hydrated ? count : 0)}
            >
              <span className="eyebrow hidden sm:inline">
                {t.header.cartLabel}
              </span>
              <svg
                viewBox="0 0 20 20"
                className="h-[18px] w-[18px] sm:hidden"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M4 6h12l-1 11H5L4 6Z" />
                <path d="M7.5 8V5.5a2.5 2.5 0 0 1 5 0V8" />
              </svg>
              <span
                key={bumpKey}
                className={cn(
                  "grid h-7 min-w-7 place-content-center rounded-full px-1.5 font-mono text-[11px] font-medium tabular-nums transition-colors",
                  hydrated && count > 0
                    ? "bg-solar text-ink"
                    : "bg-ink/[0.07] text-ink/60 group-hover:bg-bone/15 group-hover:text-bone",
                  bumpKey > 0 && "animate-bump",
                )}
              >
                {hydrated ? count : 0}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen menu */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t.header.menuDialogLabel}
        aria-hidden={!menuOpen}
        className={cn(
          "fixed inset-0 z-50 overflow-y-auto bg-forest text-bone transition-[clip-path,visibility] duration-700 [transition-timing-function:cubic-bezier(0.7,0,0.2,1)]",
          menuOpen
            ? "visible [clip-path:inset(0_0_0_0)]"
            : "invisible [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <div className="grid-lines pointer-events-none absolute inset-0 text-bone/60" />
        <div
          className="sun pointer-events-none absolute -bottom-[30vmin] -right-[18vmin] h-[80vmin] w-[80vmin] opacity-90"
          aria-hidden="true"
        />
        <div className="wrap relative flex min-h-full flex-col">
          <div className="grid h-[68px] grid-cols-[1fr_auto_1fr] items-center">
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="group flex items-center gap-3 justify-self-start py-2"
              tabIndex={menuOpen ? 0 : -1}
            >
              <X className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
              <span className="eyebrow">{t.header.menuClose}</span>
            </button>
            <Link
              href="/"
              tabIndex={menuOpen ? 0 : -1}
              aria-label={t.common.brandHomeAria}
            >
              <Logo tone="inverse" />
            </Link>
            <span />
          </div>

          <div className="grid flex-1 gap-14 py-12 md:grid-cols-[1.4fr_1fr] md:py-20">
            <nav aria-label={t.header.mainNavLabel}>
              <ul className="space-y-1">
                {mainLinks.map((l, i) => (
                  <li
                    key={l.href}
                    className={cn(
                      "transition-all duration-700",
                      menuOpen
                        ? "translate-y-0 opacity-100"
                        : "translate-y-6 opacity-0",
                    )}
                    style={{
                      transitionDelay: menuOpen ? `${180 + i * 70}ms` : "0ms",
                    }}
                  >
                    <Link
                      href={l.href}
                      tabIndex={menuOpen ? 0 : -1}
                      className="group flex items-baseline gap-5 py-1"
                    >
                      <span className="font-mono text-[11px] text-phosphor/80">
                        [{String(i + 1).padStart(2, "0")}]
                      </span>
                      <span className="display text-[clamp(2.6rem,7vw,5.6rem)] font-[750] transition-colors duration-300 group-hover:text-solar">
                        {l.label}
                      </span>
                      <ArrowUpRight className="h-7 w-7 -translate-x-3 self-center opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div
              className={cn(
                "flex flex-col gap-10 transition-all duration-700 md:pt-4",
                menuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0",
              )}
              style={{ transitionDelay: menuOpen ? "460ms" : "0ms" }}
            >
              <div>
                <p className="eyebrow mb-5 text-bone/50">
                  {t.header.tiersHeading}
                </p>
                <ul className="divide-y divide-bone/10 border-y border-bone/10">
                  {tiers.map((tier) => {
                    const localized = t.tiers[tier.slug];
                    return (
                      <li key={tier.slug}>
                        <Link
                          href={`/escala/${tier.slug}`}
                          tabIndex={menuOpen ? 0 : -1}
                          className="group flex items-center justify-between py-4"
                        >
                          <span className="flex items-baseline gap-4">
                            <span className="font-mono text-[11px] text-bone/40">
                              {tier.index}
                            </span>
                            <span className="text-xl font-medium">
                              {localized.name}
                            </span>
                          </span>
                          <span className="text-[13px] text-bone/50 transition-colors group-hover:text-solar">
                            {localized.title} →
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div>
                <p className="eyebrow mb-5 text-bone/50">
                  {t.header.talkHeading}
                </p>
                <a
                  href={`mailto:${site.email}`}
                  tabIndex={menuOpen ? 0 : -1}
                  className="block text-xl font-medium hover:text-solar sm:text-2xl"
                >
                  {site.email}
                </a>
                <a
                  href={site.phoneHref}
                  tabIndex={menuOpen ? 0 : -1}
                  className="mt-2 block font-mono text-sm text-bone/70 hover:text-bone"
                >
                  {site.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-bone/10 py-6 text-bone/50">
            <span className="flex items-center gap-3">
              <LogoMark className="h-5 w-5" animated={false} />
              <span className="font-mono text-[10.5px] uppercase tracking-[0.16em]">
                {site.domain}
              </span>
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em]">
              {t.header.footerBadge}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}