"use client";

import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import { useI18n } from "@/i18n/context";
import { site } from "@/lib/site";

export function ContactView() {
  const { t } = useI18n();
  const c = t.pages.contact;

  return (
    <>
      <PageHeader
        crumbs={[{ label: site.name, href: "/" }, { label: c.crumb }]}
        title={
          <>
            {c.title}
            <span className="text-solar">.</span>
          </>
        }
        lead={c.lead}
      />

      <section className="bg-bone">
        <div className="wrap grid gap-14 py-16 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="mb-10 flex items-center gap-4">
              <span className="grid h-9 w-9 place-content-center rounded-full bg-ink font-mono text-[11px] text-solar">
                ✉
              </span>
              <h2 className="display-narrow text-[26px] font-[700]">
                {c.formTitle}
              </h2>
            </div>
            <ContactForm />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <a
              href={`mailto:${site.email}`}
              className="group relative block overflow-hidden border border-ink bg-solar p-7 text-ink shadow-[8px_8px_0_0_var(--ink)] transition-transform hover:-translate-y-1"
            >
              <p className="eyebrow text-ink/70">{c.directEmailLabel}</p>
              <p className="display-narrow mt-5 break-all text-[clamp(1.35rem,2.4vw,1.75rem)] font-[700] leading-tight">
                {site.email}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium">
                {c.writeNow}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>

            <dl className="divide-y divide-ink/12 border border-ink/15 bg-paper">
              <div className="flex gap-4 p-6">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-solar-deep" />
                <div>
                  <dt className="eyebrow text-stone">{c.phoneLabel}</dt>
                  <dd className="mt-2">
                    <a
                      href={site.phoneHref}
                      className="font-mono text-[15px] hover:text-solar-deep"
                    >
                      {site.phone}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4 p-6">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-solar-deep" />
                <div>
                  <dt className="eyebrow text-stone">{c.hoursLabel}</dt>
                  <dd className="mt-2 text-[15px]">{c.hoursValue}</dd>
                  <dd className="mt-1 text-[13.5px] text-ink/60">
                    {c.hoursNote}
                  </dd>
                </div>
              </div>
              <div className="flex gap-4 p-6">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-solar-deep" />
                <div>
                  <dt className="eyebrow text-stone">{c.officeLabel}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed">
                    {site.address}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="border border-ink/15 bg-paper p-6">
              <p className="eyebrow text-stone">{c.faqHeading}</p>
              <div className="mt-4 divide-y divide-ink/10">
                {c.faqs.map((f) => (
                  <details
                    key={f.q}
                    className="group py-4 [&_summary::-webkit-details-marker]:hidden"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium">
                      {f.q}
                      <span className="grid h-6 w-6 shrink-0 place-content-center rounded-full border border-ink/20 font-mono text-[12px] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-[14px] leading-relaxed text-ink/65">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}