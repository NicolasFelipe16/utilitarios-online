import type { Metadata } from "next";
import { CssUnitConverterTool } from "@/components/calculators/css-unit-converter-tool";
import { AdSlot } from "@/components/ui/ad-slot";
import { RelatedCalculators } from "@/components/ui/related-calculators";

export const metadata: Metadata = {
  title: "Conversor de Unidades CSS",
  description:
    "Converta px, rem, em, %, vw, vh e outras unidades CSS com referencias de fonte e viewport em uma ferramenta rapida.",
  alternates: {
    canonical: "/conversores/css",
  },
  openGraph: {
    title: "Conversor de Unidades CSS | Utilitarios Online",
    description:
      "Converta px, rem, em, %, vw, vh e outras unidades CSS com referencias de fonte e viewport em uma ferramenta rapida.",
    url: "https://utilitarios-online.vercel.app/conversores/css",
    locale: "pt_BR",
    type: "website",
  },
};

export default function CssConverterPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Conversor de Unidades CSS",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "All",
    description:
      "Ferramenta online para converter entre as principais unidades CSS absolutas e relativas.",
    url: "https://utilitarios-online.vercel.app/conversores/css",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <CssUnitConverterTool />
        <AdSlot label="Apos o resultado" />
        <RelatedCalculators currentPath="/conversores/css" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
