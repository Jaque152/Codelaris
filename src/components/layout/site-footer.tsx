"use client";

import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { MastercardBadge, VisaBadge } from "@/components/brand/payment-badges";
import { useI18n } from "@/i18n/context";
import { site } from "@/lib/site";

export function SiteFooter() {
  const { t } = useI18n();

  const nav = [
    { href: "/", label: t.header.nav.home },
    { href: "/catalogo", label: t.header.nav.catalog },
    { href: "/carrito", label: t.header.nav.cart },
    { href: "/contacto", label: t.header.nav.contact },
  ];

  const legal = [
    { href: "/aviso-de-privacidad", label: t.legal.privacidad.title },
    { href: "/terminos-y-condiciones", label: t.legal.terminos.title },
    { href: "/politica-de-reembolsos", label: t.legal.reembolsos.title },
  ];

  return (
    <footer className="relative overflow-hidden bg-ink text-bone">
      <div className="wrap pt-20 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" aria-label={t.common.brandHomeAria}>
              <Logo tone="inverse" showDomain />
            </Link>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-bone/60">
              {t.site.tagline}
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow mb-6 text-bone/40">
              {t.footer.exploreHeading}
            </p>
            <ul className="space-y-3.5">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="link-u text-[15px] text-bone/85 hover:text-bone"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow mb-6 text-bone/40">
              {t.footer.legalHeading}
            </p>
            <ul className="space-y-3.5">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="link-u text-[15px] text-bone/85 hover:text-bone"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-6 text-bone/40">
              {t.footer.businessHeading}
            </p>
            <address className="space-y-3.5 not-italic">
              <span className="block text-[15px] text-bone/85">
                {site.name}
              </span>
              <a
                href={site.phoneHref}
                className="link-u block w-fit font-mono text-[13px] text-bone/85 hover:text-bone"
              >
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="link-u block w-fit text-[15px] text-solar hover:text-bone"
              >
                {site.email}
              </a>
            </address>
          </div>
        </div>
      </div>

      {/* giant wordmark */}
      <div
        className="wrap relative mt-16 select-none md:mt-20"
        aria-hidden="true"
      >
        <div className="display -mb-[0.2em] whitespace-nowrap text-center text-[clamp(4rem,17.5vw,15.5rem)] font-[800] lowercase leading-none tracking-[-0.06em] text-bone/[0.06]">
          codelaris<span className="text-solar/80">.</span>
        </div>
      </div>

      <div className="relative border-t border-bone/10">
        <div className="wrap flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[13px] text-bone/50">
            {t.footer.copyright}
          </span>
          <div
            className="flex items-center gap-3"
            aria-label={t.footer.paymentMethodsAria}
          >
            <span className="eyebrow mr-1 text-bone/40">
              {t.footer.securePayments}
            </span>
            <VisaBadge />
            <MastercardBadge />
          </div>
        </div>
      </div>
    </footer>
  );
}