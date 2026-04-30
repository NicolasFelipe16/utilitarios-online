import type { Metadata } from "next";
import { FreelancerPricingCalculator } from "@/components/calculators/freelancer-pricing-calculator";
import { AdSlot } from "@/components/ui/ad-slot";
import { RelatedCalculators } from "@/components/ui/related-calculators";

export const metadata: Metadata = {
  title: "Calculadora de Preco para Freelancer",
  description:
    "Calcule quanto cobrar por hora como freelancer com base em renda desejada, custos fixos mensais e margem de seguranca.",
  alternates: {
    canonical: "/precificacao/freelancer",
  },
  openGraph: {
    title: "Calculadora de Preco para Freelancer | Utilitarios Online",
    description:
      "Calcule quanto cobrar por hora como freelancer com base em renda desejada, custos fixos mensais e margem de seguranca.",
    url: "https://utilitarios-online.vercel.app/precificacao/freelancer",
    locale: "pt_BR",
    type: "website",
  },
};

export default function FreelancerPricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Calculadora de Preco para Freelancer",
    applicationCategory: "BusinessApplication",
    operatingSystem: "All",
    description:
      "Calculadora online para definir preco por hora de freelancer com base em renda, custos e margem de seguranca.",
    url: "https://utilitarios-online.vercel.app/precificacao/freelancer",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <FreelancerPricingCalculator />
        <AdSlot label="Apos o calculo" />
        <RelatedCalculators currentPath="/precificacao/freelancer" />
        <section className="glass-card p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-slate-900">Como usar</h2>
          <div className="mt-3 max-w-3xl space-y-3 text-sm leading-6 text-[var(--muted)]">
            <p>
              Esta calculadora de preco para freelancer serve para transformar meta de renda
              em valor de hora de trabalho. Voce informa quanto quer ganhar por mes, quantas
              horas realmente consegue vender, seus custos fixos e uma margem de seguranca. A
              ferramenta mostra o valor minimo por hora para nao trabalhar no prejuizo e um
              valor recomendado para cobrar com mais sustentabilidade.
            </p>
            <p>
              O uso mais importante aparece na definicao de propostas, pacotes e orcamentos.
              Em vez de escolher um preco com base em concorrente ou intuicao, voce passa a
              ver quanto precisa cobrar para manter renda, cobrir despesas e ainda ter folga
              para meses mais fracos. Isso vale para design, desenvolvimento, marketing,
              consultoria e outros servicos por projeto ou hora.
            </p>
            <p>
              O erro mais comum que essa pagina evita e calcular preco como se todas as horas
              do mes fossem faturaveis. Na pratica, parte do tempo vai para reunioes,
              prospeccao, administrativo e ajustes. Outro erro e ignorar custos fixos ou nao
              incluir margem de seguranca. O resultado costuma ser cobrar pouco e trabalhar
              muito. A calculadora corrige exatamente esse ponto.
            </p>
          </div>
        </section>
        <AdSlot label="Apos o conteudo" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
