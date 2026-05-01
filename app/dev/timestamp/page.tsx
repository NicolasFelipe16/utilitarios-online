import type { Metadata } from "next";
import { TimestampConverterTool } from "@/components/calculators/timestamp-converter-tool";
import { AdSlot } from "@/components/ui/ad-slot";
import { RelatedCalculators } from "@/components/ui/related-calculators";

export const metadata: Metadata = {
  title: "Unix Timestamp Converter",
  description:
    "Converta Unix timestamp para data local e transforme data e hora em timestamp com resposta imediata no navegador.",
  alternates: {
    canonical: "/dev/timestamp",
  },
  openGraph: {
    title: "Unix Timestamp Converter | Utilitarios Online",
    description:
      "Converta Unix timestamp para data local e transforme data e hora em timestamp com resposta imediata no navegador.",
    url: "https://utilitarios-online.vercel.app/dev/timestamp",
    locale: "pt_BR",
    type: "website",
  },
};

export default function TimestampPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Unix Timestamp Converter",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "All",
    description:
      "Ferramenta online para converter Unix timestamp em data local e gerar timestamp a partir de data e hora.",
    url: "https://utilitarios-online.vercel.app/dev/timestamp",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <TimestampConverterTool />
        <AdSlot label="Apos o resultado" />
        <RelatedCalculators currentPath="/dev/timestamp" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
