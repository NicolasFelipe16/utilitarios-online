import type { Metadata } from "next";
import { CpfCnpjGeneratorTool } from "@/components/calculators/cpf-cnpj-generator-tool";
import { AdSlot } from "@/components/ui/ad-slot";
import { RelatedCalculators } from "@/components/ui/related-calculators";

export const metadata: Metadata = {
  title: "Gerador de CPF e CNPJ",
  description:
    "Gere CPF e CNPJ validos e ficticios para testes, formularios e desenvolvimento com ou sem formatacao no navegador.",
  alternates: {
    canonical: "/tools/cpf-cnpj",
  },
  openGraph: {
    title: "Gerador de CPF e CNPJ | Utilitarios Online",
    description:
      "Gere CPF e CNPJ validos e ficticios para testes, formularios e desenvolvimento com ou sem formatacao no navegador.",
    url: "https://utilitarios-online.vercel.app/tools/cpf-cnpj",
    locale: "pt_BR",
    type: "website",
  },
};

export default function CpfCnpjPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Gerador de CPF e CNPJ",
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    description:
      "Ferramenta online para gerar CPFs e CNPJs validos e ficticios para testes e desenvolvimento.",
    url: "https://utilitarios-online.vercel.app/tools/cpf-cnpj",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <CpfCnpjGeneratorTool />
        <AdSlot label="Apos o resultado" />
        <RelatedCalculators currentPath="/tools/cpf-cnpj" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
