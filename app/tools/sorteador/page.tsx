import type { Metadata } from "next";
import { PickerTool } from "@/components/calculators/picker-tool";
import { AdSlot } from "@/components/ui/ad-slot";
import { RelatedCalculators } from "@/components/ui/related-calculators";

export const metadata: Metadata = {
  title: "Sorteador de Numeros e Nomes",
  description:
    "Sorteie numeros por intervalo ou nomes de uma lista com resultado imediato para decisoes rapidas, jogos e selecoes.",
  alternates: {
    canonical: "/tools/sorteador",
  },
  openGraph: {
    title: "Sorteador de Numeros e Nomes | Utilitarios Online",
    description:
      "Sorteie numeros por intervalo ou nomes de uma lista com resultado imediato para decisoes rapidas, jogos e selecoes.",
    url: "https://utilitarios-online.vercel.app/tools/sorteador",
    locale: "pt_BR",
    type: "website",
  },
};

export default function PickerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Sorteador de Numeros e Nomes",
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    description:
      "Ferramenta online para sortear numeros em intervalo ou nomes a partir de uma lista.",
    url: "https://utilitarios-online.vercel.app/tools/sorteador",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <PickerTool />
        <AdSlot label="Apos o resultado" />
        <RelatedCalculators currentPath="/tools/sorteador" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
