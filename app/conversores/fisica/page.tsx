import type { Metadata } from "next";
import { PhysicalUnitConverterTool } from "@/components/calculators/physical-unit-converter-tool";
import { AdSlot } from "@/components/ui/ad-slot";
import { RelatedCalculators } from "@/components/ui/related-calculators";

export const metadata: Metadata = {
  title: "Conversor de Unidades Fisicas",
  description:
    "Converta unidades de comprimento, massa, tempo, energia, temperatura e outras grandezas fisicas de forma rapida em um unico lugar.",
  alternates: {
    canonical: "/conversores/fisica",
  },
  openGraph: {
    title: "Conversor de Unidades Fisicas | Utilitarios Online",
    description:
      "Converta unidades de comprimento, massa, tempo, energia, temperatura e outras grandezas fisicas de forma rapida em um unico lugar.",
    url: "https://utilitarios-online.vercel.app/conversores/fisica",
    locale: "pt_BR",
    type: "website",
  },
};

export default function PhysicalConverterPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Conversor de Unidades Fisicas",
    applicationCategory: "EducationalApplication",
    operatingSystem: "All",
    description:
      "Ferramenta online para converter entre diferentes categorias de unidades fisicas em um unico lugar.",
    url: "https://utilitarios-online.vercel.app/conversores/fisica",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <PhysicalUnitConverterTool />
        <AdSlot label="Apos o resultado" />
        <RelatedCalculators currentPath="/conversores/fisica" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
