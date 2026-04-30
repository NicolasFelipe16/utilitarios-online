import type { Metadata } from "next";
import { NumericBaseConverterTool } from "@/components/calculators/numeric-base-converter-tool";
import { AdSlot } from "@/components/ui/ad-slot";
import { RelatedCalculators } from "@/components/ui/related-calculators";

export const metadata: Metadata = {
  title: "Conversor de Bases Numericas",
  description:
    "Converta valores entre binario, octal, decimal e hexadecimal com validacao por base e resultado imediato no navegador.",
  alternates: {
    canonical: "/conversores/base-numerica",
  },
  openGraph: {
    title: "Conversor de Bases Numericas | Utilitarios Online",
    description:
      "Converta valores entre binario, octal, decimal e hexadecimal com validacao por base e resultado imediato no navegador.",
    url: "https://utilitarios-online.vercel.app/conversores/base-numerica",
    locale: "pt_BR",
    type: "website",
  },
};

export default function NumericBasePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Conversor de Bases Numericas",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "All",
    description:
      "Ferramenta online para converter entre binario, octal, decimal e hexadecimal.",
    url: "https://utilitarios-online.vercel.app/conversores/base-numerica",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <NumericBaseConverterTool />
        <AdSlot label="Apos o resultado" />
        <RelatedCalculators currentPath="/conversores/base-numerica" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
