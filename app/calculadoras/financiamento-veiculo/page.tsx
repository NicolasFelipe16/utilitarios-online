import type { Metadata } from "next";
import { VehicleFinancingCalculator } from "@/components/calculators/vehicle-financing-calculator";
import { RelatedCalculators } from "@/components/ui/related-calculators";
import { AdSlot } from "@/components/ui/ad-slot";

export const metadata: Metadata = {
  title: "Calculadora de Financiamento de Veiculo",
  description:
    "Simule parcelas, juros e custo total do financiamento de veiculo em segundos e compare cenarios antes de fechar a compra.",
  alternates: {
    canonical: "/calculadoras/financiamento-veiculo",
  },
  openGraph: {
    title: "Calculadora de Financiamento de Veiculo | Utilitarios Online",
    description:
      "Simule parcelas, juros e custo total do financiamento de veiculo em segundos e compare cenarios antes de fechar a compra.",
    url: "https://utilitarios-online.vercel.app/calculadoras/financiamento-veiculo",
    locale: "pt_BR",
    type: "website",
  },
};

export default function FinancingVehiclePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Calculadora de Financiamento de Veiculo",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    description:
      "Calculadora online para simular parcela, total pago e juros de financiamento de veiculo.",
    url: "https://utilitarios-online.vercel.app/calculadoras/financiamento-veiculo",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <VehicleFinancingCalculator />
        <AdSlot label="Apos o calculo" />
        <RelatedCalculators currentPath="/calculadoras/financiamento-veiculo" />
        <section className="glass-card p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-slate-900">Como usar</h2>
          <div className="mt-3 max-w-3xl space-y-3 text-sm leading-6 text-[var(--muted)]">
            <p>
              Esta calculadora de financiamento de veiculo mostra, de forma imediata, quanto
              sua escolha de entrada, juros e prazo altera o custo real da compra. Basta
              informar o valor do carro, a entrada, a taxa de juros mensal e o numero de
              parcelas para ver a parcela estimada, o total pago no final, o valor dos juros
              e o peso desses juros sobre o preco original do veiculo.
            </p>
            <p>
              O momento certo de usar essa ferramenta e antes de assinar a proposta, nao
              depois. Ela ajuda a comparar cenarios com mais entrada, menos parcelas ou taxa
              diferente, o que faz muita diferenca no bolso. Em vez de olhar apenas para uma
              parcela que parece caber no mes, voce passa a enxergar o custo total da
              decisao.
            </p>
            <p>
              Isso importa porque um erro comum em financiamento e focar so na parcela e
              ignorar quanto sera pago a mais ao longo do contrato. Outro erro frequente e
              aceitar um prazo longo para baixar a parcela sem perceber o impacto nos juros.
              A calculadora evita esse tipo de leitura incompleta e deixa a comparacao mais
              objetiva antes da compra.
            </p>
          </div>
        </section>
        <AdSlot label="Apos o conteudo" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
