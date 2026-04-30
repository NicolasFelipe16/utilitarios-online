import type { Metadata } from "next";
import { InvestmentSimulatorCalculator } from "@/components/calculators/investment-simulator-calculator";
import { AdSlot } from "@/components/ui/ad-slot";
import { RelatedCalculators } from "@/components/ui/related-calculators";

export const metadata: Metadata = {
  title: "Simulador de Investimento",
  description:
    "Simule o crescimento do investimento com valor inicial, aportes e taxa para ver total acumulado, total investido e rendimento.",
  alternates: {
    canonical: "/calculadoras/simulador-investimento",
  },
  openGraph: {
    title: "Simulador de Investimento | Utilitarios Online",
    description:
      "Simule o crescimento do investimento com valor inicial, aportes e taxa para ver total acumulado, total investido e rendimento.",
    url: "https://utilitarios-online.vercel.app/calculadoras/simulador-investimento",
    locale: "pt_BR",
    type: "website",
  },
};

export default function InvestmentSimulatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Simulador de Investimento",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    description:
      "Simulador online para calcular valor final, total investido e rendimento de um investimento.",
    url: "https://utilitarios-online.vercel.app/calculadoras/simulador-investimento",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <InvestmentSimulatorCalculator />
        <AdSlot label="Apos o calculo" />
        <RelatedCalculators currentPath="/calculadoras/simulador-investimento" />
        <section className="glass-card p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-slate-900">Como usar</h2>
          <div className="mt-3 max-w-3xl space-y-3 text-sm leading-6 text-[var(--muted)]">
            <p>
              O simulador de investimento ajuda a projetar o crescimento de um plano de
              aporte com base em quatro informacoes simples: valor inicial, aporte mensal,
              taxa de rendimento e prazo. Com isso, voce visualiza o valor final acumulado,
              quanto colocou do proprio bolso e qual parte do resultado veio do rendimento ao
              longo do tempo.
            </p>
            <p>
              Essa ferramenta faz mais sentido quando voce quer testar metas reais, como
              formar reserva, juntar capital para uma compra, organizar aposentadoria ou
              avaliar se um aporte mensal atual esta suficiente. Em vez de depender de uma
              conta aproximada, voce consegue comparar cenarios com prazos, taxas e aportes
              diferentes no mesmo instante.
            </p>
            <p>
              O impacto pratico e grande porque pequenas mudancas nesses fatores alteram o
              resultado final de forma relevante. Um erro comum e acreditar que so a taxa
              importa, quando o prazo e a disciplina dos aportes pesam muito. Outro erro e
              criar uma meta sem distinguir o que sera capital investido e o que sera
              rendimento. O simulador evita essa leitura superficial e deixa a projeção mais
              util para decidir.
            </p>
          </div>
        </section>
        <AdSlot label="Apos o conteudo" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
