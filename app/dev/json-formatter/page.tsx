import type { Metadata } from "next";
import { JsonFormatterTool } from "@/components/calculators/json-formatter-tool";
import { AdSlot } from "@/components/ui/ad-slot";
import { RelatedCalculators } from "@/components/ui/related-calculators";

export const metadata: Metadata = {
  title: "JSON Formatter",
  description:
    "Cole, valide e formate JSON bruto com indentacao legivel para revisar payloads, APIs e arquivos de configuracao.",
  alternates: {
    canonical: "/dev/json-formatter",
  },
  openGraph: {
    title: "JSON Formatter | Utilitarios Online",
    description:
      "Cole, valide e formate JSON bruto com indentacao legivel para revisar payloads, APIs e arquivos de configuracao.",
    url: "https://utilitarios-online.vercel.app/dev/json-formatter",
    locale: "pt_BR",
    type: "website",
  },
};

export default function JsonFormatterPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "JSON Formatter",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "All",
    description:
      "Ferramenta online para validar e formatar JSON com indentacao legivel e copia rapida.",
    url: "https://utilitarios-online.vercel.app/dev/json-formatter",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <JsonFormatterTool />
        <AdSlot label="Apos o resultado" />
        <RelatedCalculators currentPath="/dev/json-formatter" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
