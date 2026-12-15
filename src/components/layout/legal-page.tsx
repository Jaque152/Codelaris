"use client";

import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { useI18n } from "@/i18n/context";
import type { LegalKey } from "@/i18n/types";
import { type LegalDoc, legalDocs } from "@/lib/legal";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const slugId = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const SLUG_TO_KEY: Record<string, LegalKey> = {
  "aviso-de-privacidad": "privacidad",
  "terminos-y-condiciones": "terminos",
  "politica-de-reembolsos": "reembolsos",
};

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const { t } = useI18n();
  const key = SLUG_TO_KEY[doc.slug];
  const localized = key ? t.legal[key] : doc;

  return (
    <>
      <PageHeader
        crumbs={[
          { label: site.name, href: "/" },
          { label: t.legalPage.legalCrumb },
          { label: localized.title },
        ]}
        title={localized.title}
        lead={localized.note}
        sun={false}
      />
      <section className="bg-bone">
        <div className="wrap grid gap-12 py-16 md:py-20 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-stone">{t.legalPage.tocHeading}</p>
              <ol className="mt-5 space-y-2.5 border-l border-ink/15 pl-5">
                {localized.sections.map((s, i) => (
                  <li key={s.h}>
                    <a
                      href={`#${slugId(s.h)}`}
                      className="group flex gap-3 text-[14px] text-ink/70 hover:text-ink"
                    >
                      <span className="font-mono text-[11px] text-solar-deep">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="link-u">{s.h}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <p className="eyebrow mt-10 text-stone">
                {t.legalPage.otherDocsHeading}
              </p>
              <ul className="mt-4 space-y-2">
                {(Object.entries(legalDocs) as [LegalKey, LegalDoc][]).map(
                  ([k, d]) => {
                    const title = t.legal[k]?.title ?? d.title;
                    return (
                      <li key={d.slug}>
                        <Link
                          href={`/${d.slug}`}
                          className={cn(
                            "text-[14px]",
                            d.slug === doc.slug
                              ? "font-medium text-ink"
                              : "text-ink/65 hover:text-ink",
                          )}
                        >
                          {d.slug === doc.slug ? "→ " : ""}
                          {title}
                        </Link>
                      </li>
                    );
                  },
                )}
              </ul>
            </div>
          </aside>

          <article className="lg:col-span-8">
            <div className="border-t border-ink">
              {localized.sections.map((s, i) => (
                <section
                  key={s.h}
                  id={slugId(s.h)}
                  className="scroll-mt-28 border-b border-ink/12 py-8"
                >
                  <h2 className="display-narrow flex items-baseline gap-4 text-[24px] font-[700]">
                    <span className="font-mono text-[12px] font-normal text-solar-deep">
                      {i + 1}.
                    </span>
                    {s.h}
                  </h2>
                  <p className="mt-4 max-w-[62ch] text-[16.5px] leading-[1.75] text-ink/75">
                    {s.p}
                  </p>
                </section>
              ))}
            </div>
            <div className="mt-10 border border-ink/15 bg-paper p-6 text-[14.5px] text-ink/70">
              {t.legalPage.questionsStart}{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-medium text-ink underline decoration-solar decoration-2 underline-offset-4"
              >
                {site.email}
              </a>{" "}
              {t.legalPage.questionsMiddle}{" "}
              <Link
                href="/contacto"
                className="font-medium text-ink underline decoration-solar decoration-2 underline-offset-4"
              >
                {t.legalPage.questionsLink}
              </Link>
              .
            </div>
          </article>
        </div>
      </section>
    </>
  );
}