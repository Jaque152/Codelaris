"use client";

import { PageHeader } from "@/components/layout/page-header";
import { CatalogBrowser } from "@/components/shop/catalog-browser";
import { useI18n } from "@/i18n/context";
import { site } from "@/lib/site";

export function CatalogView() {
  const { t } = useI18n();
  const c = t.pages.catalog;

  return (
    <>
      <PageHeader
        crumbs={[{ label: site.name, href: "/" }, { label: c.crumb }]}
        title={c.title}
        lead={c.lead}
      />
      <CatalogBrowser />
    </>
  );
}