import type { Metadata } from "next";
import { WordCounterTool } from "@/components/calculators/word-counter-tool";
import { AdSlot } from "@/components/ui/ad-slot";
import { RelatedCalculators } from "@/components/ui/related-calculators";

export const metadata: Metadata = {
  title: "Contador de Palavras",
  description:
    "Conte palavras, caracteres, frases e tempo de leitura em tempo real para textos de SEO, estudo, redacao e trabalho.",
  alternates: {
    canonical: "/tools/contador-palavras",
  },
  openGraph: {
    title: "Contador de Palavras | Utilitarios Online",
    description:
      "Conte palavras, caracteres, frases e tempo de leitura em tempo real para textos de SEO, estudo, redacao e trabalho.",
    url: "https://utilitarios-online.vercel.app/tools/contador-palavras",
    locale: "pt_BR",
    type: "website",
  },
};

export default function WordCounterPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Contador de Palavras",
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    description:
      "Ferramenta online para contar palavras, caracteres, frases e tempo estimado de leitura.",
    url: "https://utilitarios-online.vercel.app/tools/contador-palavras",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <WordCounterTool />
        <AdSlot label="Apos o resultado" />
        <RelatedCalculators currentPath="/tools/contador-palavras" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
