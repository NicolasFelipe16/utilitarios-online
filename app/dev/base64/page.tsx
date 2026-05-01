import type { Metadata } from "next";
import { Base64Tool } from "@/components/calculators/base64-tool";
import { AdSlot } from "@/components/ui/ad-slot";
import { RelatedCalculators } from "@/components/ui/related-calculators";

export const metadata: Metadata = {
  title: "Base64 Encoder and Decoder",
  description:
    "Codifique texto em Base64 ou decodifique strings Base64 diretamente no navegador com copia rapida e validacao simples.",
  alternates: {
    canonical: "/dev/base64",
  },
  openGraph: {
    title: "Base64 Encoder and Decoder | Utilitarios Online",
    description:
      "Codifique texto em Base64 ou decodifique strings Base64 diretamente no navegador com copia rapida e validacao simples.",
    url: "https://utilitarios-online.vercel.app/dev/base64",
    locale: "pt_BR",
    type: "website",
  },
};

export default function Base64Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Base64 Encoder and Decoder",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "All",
    description:
      "Ferramenta online para codificar e decodificar Base64 com uso rapido e simples no navegador.",
    url: "https://utilitarios-online.vercel.app/dev/base64",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <Base64Tool />
        <AdSlot label="Apos o resultado" />
        <RelatedCalculators currentPath="/dev/base64" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
