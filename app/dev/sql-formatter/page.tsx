import type { Metadata } from "next";
import { SqlFormatterTool } from "@/components/calculators/sql-formatter-tool";
import { AdSlot } from "@/components/ui/ad-slot";
import { RelatedCalculators } from "@/components/ui/related-calculators";

export const metadata: Metadata = {
  title: "SQL Formatter",
  description:
    "Formate SQL bruto com quebras de linha e melhor legibilidade para revisar queries, joins, filtros e colunas mais rapido.",
  alternates: {
    canonical: "/dev/sql-formatter",
  },
  openGraph: {
    title: "SQL Formatter | Utilitarios Online",
    description:
      "Formate SQL bruto com quebras de linha e melhor legibilidade para revisar queries, joins, filtros e colunas mais rapido.",
    url: "https://utilitarios-online.vercel.app/dev/sql-formatter",
    locale: "pt_BR",
    type: "website",
  },
};

export default function SqlFormatterPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "SQL Formatter",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "All",
    description:
      "Ferramenta online para formatar SQL com melhor legibilidade e copia rapida do resultado.",
    url: "https://utilitarios-online.vercel.app/dev/sql-formatter",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <SqlFormatterTool />
        <AdSlot label="Apos o resultado" />
        <RelatedCalculators currentPath="/dev/sql-formatter" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
