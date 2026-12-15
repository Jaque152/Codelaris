import type { Metadata } from "next";
import { CatalogView } from "@/components/pages/catalog-view";

export const metadata: Metadata = {
  title: "Catálogo de agentes",
  description:
    "Once agentes inteligentes, de la respuesta inmediata a la infraestructura autónoma. Todos los precios en MXN + IVA.",
};

export default function CatalogPage() {
  return <CatalogView />;
}