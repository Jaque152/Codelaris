import type { Metadata } from "next";
import { ContactView } from "@/components/pages/contact-view";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Escríbenos a ${site.email}. Te ayudamos a elegir el agente de IA correcto para tu operación.`,
};

export default function ContactPage() {
  return <ContactView />;
}