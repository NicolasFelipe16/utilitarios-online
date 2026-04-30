import type { Metadata } from "next";
import { CompoundInterestCalculator } from "@/components/calculators/compound-interest-calculator";
import { RelatedCalculators } from "@/components/ui/related-calculators";
import { AdSlot } from "@/components/ui/ad-slot";

export const metadata: Metadata = {
  title: "Calculadora de Juros Compostos",
  description:
    "Calcule juros compostos com valor inicial, aporte mensal e taxa de rendimento para estimar valor final, aporte e lucro.",
  alternates: {
    canonical: "/calculadoras/juros-compostos",
  },
  openGraph: {
    title: "Calculadora de Juros Compostos | Utilitarios Online",
    description:
      "Calcule juros compostos com valor inicial, aporte mensal e taxa de rendimento para estimar valor final, aporte e lucro.",
    url: "https://utilitarios-online.vercel.app/calculadoras/juros-compostos",
    locale: "pt_BR",
    type: "website",
  },
};

export default function CompoundInterestPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Calculadora de Juros Compostos",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    description:
      "Calculadora online para simular valor acumulado, total investido e juros compostos.",
    url: "https://utilitarios-online.vercel.app/calculadoras/juros-compostos",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <CompoundInterestCalculator />
        <AdSlot label="Apos o calculo" />
        <RelatedCalculators currentPath="/calculadoras/juros-compostos" />
        <section className="glass-card p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-slate-900">Como usar</h2>
          <div className="mt-3 max-w-3xl space-y-3 text-sm leading-6 text-[var(--muted)]">
            <p>
              Esta calculadora de juros compostos serve para estimar quanto um valor inicial
              pode crescer ao longo do tempo quando existe rendimento recorrente e, se
              desejar, aportes mensais. Voce informa o capital inicial, o valor do aporte, a
              taxa de juros ao mes e o periodo da simulacao para ver o total acumulado, o
              total investido e quanto do resultado veio apenas dos juros.
            </p>
            <p>
              O melhor uso dessa ferramenta e comparar cenarios antes de investir ou antes de
              definir uma meta financeira. Ela ajuda a responder perguntas praticas, como o
              impacto de aumentar o aporte, prolongar o prazo ou buscar uma taxa melhor. Isso
              e especialmente util para reserva, aposentadoria, compra planejada e metas de
              medio e longo prazo.
            </p>
            <p>
              O erro mais comum que ela evita e subestimar o efeito do tempo. Muita gente
              olha apenas para o aporte mensal e ignora o quanto a taxa e o prazo mudam o
              resultado final. Outro erro frequente e confundir valor investido com lucro. Ao
              separar claramente aporte e juros ganhos, a ferramenta ajuda a tomar decisoes
              com mais criterio e menos chute.
            </p>
          </div>
        </section>
        <AdSlot label="Apos o conteudo" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
