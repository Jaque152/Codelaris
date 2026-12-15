import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { legalDocs } from "@/lib/legal";

const doc = legalDocs.privacidad;

export const metadata: Metadata = { title: doc.title };

export default function PrivacyPage() {
  return <LegalPage doc={doc} />;
}
