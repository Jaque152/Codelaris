import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { legalDocs } from "@/lib/legal";

const doc = legalDocs.terminos;

export const metadata: Metadata = { title: doc.title };

export default function TermsPage() {
  return <LegalPage doc={doc} />;
}
