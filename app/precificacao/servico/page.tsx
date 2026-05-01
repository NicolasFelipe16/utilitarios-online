import type { Metadata } from "next";
import { ServicePricingCalculator } from "@/components/calculators/service-pricing-calculator";
import { AdSlot } from "@/components/ui/ad-slot";
import { RelatedCalculators } from "@/components/ui/related-calculators";

export const metadata: Metadata = {
  title: "Calculadora de Preco de Servico",
  description:
    "Descubra quanto cobrar por um servico considerando hora de trabalho, custos adicionais e margem de lucro desejada.",
  alternates: {
    canonical: "/precificacao/servico",
  },
  openGraph: {
    title: "Calculadora de Preco de Servico | Utilitarios Online",
    description:
      "Descubra quanto cobrar por um servico considerando hora de trabalho, custos adicionais e margem de lucro desejada.",
    url: "https://utilitarios-online.vercel.app/precificacao/servico",
    locale: "pt_BR",
    type: "website",
  },
};

export default function ServicePricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Calculadora de Preco de Servico",
    applicationCategory: "BusinessApplication",
    operatingSystem: "All",
    description:
      "Calculadora online para definir preco de servico com base em hora de trabalho, custos e margem.",
    url: "https://utilitarios-online.vercel.app/precificacao/servico",
  };

  return (
    <div className="shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-4 pb-8">
        <ServicePricingCalculator />
        <AdSlot label="Apos o calculo" />
        <RelatedCalculators currentPath="/precificacao/servico" />
        <section className="glass-card p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-slate-900">Como usar</h2>
          <div className="mt-3 max-w-3xl space-y-3 text-sm leading-6 text-[var(--muted)]">
            <p>
              A calculadora de preco de servico ajuda a sair do chute na hora de montar um
              orcamento. Voce informa o valor da sua hora de trabalho, o tempo estimado para
              executar o servico, custos adicionais e a margem desejada. Com isso, a
              ferramenta mostra o custo total do servico, o preco final recomendado, o lucro
              esperado e a margem aplicada.
            </p>
            <p>
              O melhor momento para usar essa pagina e antes de enviar proposta, fechar
              contrato ou rever precos de servicos recorrentes. Ela e pratica para agencias,
              prestadores tecnicos, consultores, designers, social media, manutencao e quase
              qualquer operacao que depende de tempo e custo extra para entregar.
            </p>
            <p>
              O erro mais comum e considerar apenas horas de execucao e esquecer materiais,
              deslocamento, taxas, revisoes ou folga comercial. Outro erro e aplicar margem
              sem saber qual e o custo real da entrega. Isso leva a orcamentos que parecem
              bons no papel, mas deixam pouco retorno. A calculadora evita esse buraco e da
              mais clareza antes de negociar.
            </p>
          </div>
        </section>
        <AdSlot label="Apos o conteudo" />
        <AdSlot label="Final da pagina" />
      </div>
    </div>
  );
}
