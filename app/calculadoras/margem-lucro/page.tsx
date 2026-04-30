import type { Metadata } from "next";
import { ProfitMarginCalculator } from "@/components/calculators/profit-margin-calculator";
import { RelatedCalculators } from "@/components/ui/related-calculators";
import { AdSlot } from "@/components/ui/ad-slot";

export const metadata: Metadata = {
  title: "Calculadora de Margem de Lucro",
  description:
    "Descubra lucro absoluto e margem de lucro percentual a partir do custo e do preco de venda em uma calculadora rapida.",
  alternates: {
    canonical: "/calculadoras/margem-lucro",
  },
  openGraph: {
    title: "Calculadora de Margem de Lucro | Utilitarios Online",
    description:
      "Descubra lucro absoluto e margem de lucro percentual a partir do custo e do preco de venda em uma calculadora rapida.",
    url: "https://utilitarios-online.vercel.app/calculadoras/margem-lucro",
    locale: "pt_BR",
    type: "website",
  },
};

export default function ProfitMarginPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Calculadora de Margem de Lucro",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    description:
      "Calculadora online para descobrir lucro absoluto e margem de lucro em percentual.",
    url: "https://utilitarios-online.vercel.app/calculadoras/margem-lucro",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <ProfitMarginCalculator />
        <AdSlot label="Apos o calculo" />
        <RelatedCalculators currentPath="/calculadoras/margem-lucro" />
        <section className="glass-card p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-slate-900">Como usar</h2>
          <div className="mt-3 max-w-3xl space-y-3 text-sm leading-6 text-[var(--muted)]">
            <p>
              A calculadora de margem de lucro mostra se o preco de venda realmente compensa
              em relacao ao custo do produto. Voce informa apenas custo e preco de venda, e a
              ferramenta retorna o lucro em valor e a margem percentual. Esse resumo rapido e
              suficiente para entender se a operacao esta saudavel ou se o preco atual esta
              apertado demais.
            </p>
            <p>
              O momento ideal para usar essa pagina e antes de definir preco, aplicar
              desconto, entrar em promocao ou revisar tabela depois de aumento de custo. Ela
              tambem e util para validar rapidamente ofertas feitas por vendedores, parceiros
              ou marketplaces sem precisar abrir planilha.
            </p>
            <p>
              Isso importa porque um erro muito comum e olhar apenas para o valor que sobra em
              reais e ignorar a margem percentual, ou fazer o contrario. Outro erro e reduzir
              preco para vender mais sem perceber que a margem ficou fraca demais. A
              calculadora evita essa leitura incompleta e ajuda a tomar decisao com base em
              numero claro, nao em percepcao.
            </p>
          </div>
        </section>
        <AdSlot label="Apos o conteudo" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
