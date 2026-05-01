import type { Metadata } from "next";
import { ProductPricingCalculator } from "@/components/calculators/product-pricing-calculator";
import { AdSlot } from "@/components/ui/ad-slot";
import { RelatedCalculators } from "@/components/ui/related-calculators";

export const metadata: Metadata = {
  title: "Calculadora de Preco de Produto",
  description:
    "Defina o preco de venda ideal do produto considerando custo, impostos, taxas extras e margem de lucro desejada.",
  alternates: {
    canonical: "/precificacao/produto",
  },
  openGraph: {
    title: "Calculadora de Preco de Produto | Utilitarios Online",
    description:
      "Defina o preco de venda ideal do produto considerando custo, impostos, taxas extras e margem de lucro desejada.",
    url: "https://utilitarios-online.vercel.app/precificacao/produto",
    locale: "pt_BR",
    type: "website",
  },
};

export default function ProductPricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Calculadora de Preco de Produto",
    applicationCategory: "BusinessApplication",
    operatingSystem: "All",
    description:
      "Calculadora online para definir preco de venda de produto com custo, impostos, taxas e margem.",
    url: "https://utilitarios-online.vercel.app/precificacao/produto",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <ProductPricingCalculator />
        <AdSlot label="Apos o calculo" />
        <RelatedCalculators currentPath="/precificacao/produto" />
        <section className="glass-card p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-slate-900">Como usar</h2>
          <div className="mt-3 max-w-3xl space-y-3 text-sm leading-6 text-[var(--muted)]">
            <p>
              A calculadora de preco de produto ajuda a definir um valor de venda que nao
              ignore impostos, taxas e margem de lucro. Voce informa o custo base do produto,
              a taxa de imposto, custos adicionais e a margem desejada. A ferramenta calcula
              o custo total da unidade, o preco final sugerido, o lucro por unidade e a
              margem real aplicada.
            </p>
            <p>
              Ela e especialmente util para ecommerce, revenda, infoproduto, produto fisico e
              operacoes que vendem em canal com taxa variavel. Em vez de fazer conta manual
              ou usar um markup arbitrario, voce consegue testar cenarios de margem e entender
              rapidamente como imposto e despesa extra afetam o preco final.
            </p>
            <p>
              O erro mais comum que essa ferramenta evita e precificar olhando apenas para o
              custo de compra ou producao, sem incluir o restante da operacao. Outro erro e
              definir margem desejada sem perceber que a taxa do canal ou o imposto ja
              consomem boa parte do valor. Com esse calculo, fica mais facil evitar vender
              bem e lucrar mal.
            </p>
          </div>
        </section>
        <AdSlot label="Apos o conteudo" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
