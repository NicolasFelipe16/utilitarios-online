import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ferramentas online",
  description:
    "Acesse calculadoras, conversores e ferramentas rapidas para financas, desenvolvimento e tarefas do dia a dia em um so lugar.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ferramentas online | Utilitarios Online",
    description:
      "Acesse calculadoras, conversores e ferramentas rapidas para financas, desenvolvimento e tarefas do dia a dia em um so lugar.",
    url: "https://utilitarios-online.vercel.app",
    locale: "pt_BR",
    type: "website",
  },
};

const calculators = [
  {
    href: "/calculadoras/financiamento-veiculo",
    label: "Calculadora de financiamento de veiculo",
    description: "Simule parcela, total pago e juros antes de fechar o financiamento.",
  },
  {
    href: "/calculadoras/juros-compostos",
    label: "Calculadora de juros compostos",
    description: "Veja quanto seu dinheiro pode crescer com aportes e taxa mensal.",
  },
  {
    href: "/calculadoras/simulador-investimento",
    label: "Simulador de investimento",
    description: "Projete valor final, total investido e rendimento do seu aporte.",
  },
  {
    href: "/calculadoras/margem-lucro",
    label: "Calculadora de margem de lucro",
    description: "Calcule lucro absoluto e margem percentual de forma rapida.",
  },
];

const devTools = [
  {
    href: "/dev/json-formatter",
    label: "JSON Formatter",
    description: "Cole, valide e formate JSON bruto com leitura mais clara em segundos.",
  },
  {
    href: "/dev/sql-formatter",
    label: "SQL Formatter",
    description: "Organize queries SQL com quebras de linha e estrutura mais legivel.",
  },
  {
    href: "/dev/base64",
    label: "Base64 Encoder and Decoder",
    description: "Converta texto para Base64 e decodifique strings com resposta imediata.",
  },
  {
    href: "/dev/timestamp",
    label: "Unix Timestamp Converter",
    description: "Converta Unix timestamp para data local ou gere timestamp a partir da data.",
  },
];

const converters = [
  {
    href: "/conversores/css",
    label: "Conversor de unidades CSS",
    description: "Converta entre px, rem, em, %, vw, vh e outras unidades usadas no frontend.",
  },
  {
    href: "/conversores/base-numerica",
    label: "Conversor de bases numericas",
    description: "Converta entre binario, octal, decimal e hexadecimal com selecao livre de bases.",
  },
  {
    href: "/conversores/fisica",
    label: "Conversor de unidades fisicas",
    description: "Converta grandezas como comprimento, massa, tempo, energia e temperatura.",
  },
];

const utilityTools = [
  {
    href: "/tools/contador-palavras",
    label: "Contador de palavras",
    description: "Conte palavras, caracteres e frases em tempo real para textos e conteudos.",
  },
  {
    href: "/tools/sorteador",
    label: "Sorteador de numeros e nomes",
    description: "Sorteie numeros por intervalo ou nomes a partir de uma lista simples.",
  },
  {
    href: "/tools/cpf-cnpj",
    label: "Gerador de CPF e CNPJ",
    description: "Gere documentos validos e ficticios para testes de formularios e sistemas.",
  },
];

export default function HomePage() {
  return (
    <div className="shell space-y-4">
      <section className="space-y-3 px-1 py-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Ferramentas online para calcular, converter e formatar com rapidez
        </h1>
        <div className="max-w-4xl space-y-3 text-sm leading-6 text-[var(--muted)] sm:text-base">
          <p>
            O Utilitarios Online reune calculadoras financeiras, ferramentas de
            precificacao, utilitarios para desenvolvedores, conversores tecnicos e recursos
            praticos para tarefas comuns do dia a dia. A proposta e simples: abrir a pagina,
            preencher o minimo necessario e obter um resultado claro sem cadastro, sem etapas
            extras e sem dependencia de backend.
          </p>
          <p>
            Nesta pagina inicial voce encontra apenas ferramentas que ja estao prontas para
            uso. Navegue pelas categorias para acessar simuladores de investimento,
            formatadores de JSON e SQL, conversores de unidades e utilitarios de alta busca
            como contador de palavras, sorteador e gerador de CPF e CNPJ.
          </p>
        </div>
      </section>

      <section id="calculadoras" className="glass-card p-5 sm:p-6">
        <h2 className="text-xl font-semibold text-slate-900">Calculadoras</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Acesse direto as ferramentas disponiveis.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {calculators.map((calculator) => (
            <Link
              key={calculator.href}
              href={calculator.href}
              className="rounded-xl border border-[var(--border)] bg-white px-4 py-3 transition hover:bg-slate-50"
            >
              <p className="text-sm font-semibold text-slate-900">{calculator.label}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{calculator.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="precificacao" className="glass-card p-5 sm:p-6">
        <h2 className="text-xl font-semibold text-slate-900">Precificacao</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Ferramentas para definir melhor quanto cobrar.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Link
            href="/precificacao/freelancer"
            className="rounded-xl border border-[var(--border)] bg-white px-4 py-3 transition hover:bg-slate-50"
          >
            <p className="text-sm font-semibold text-slate-900">
              Calculadora de preco para freelancer
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Calcule valor minimo e recomendado por hora com base em renda e custos.
            </p>
          </Link>
          <Link
            href="/precificacao/produto"
            className="rounded-xl border border-[var(--border)] bg-white px-4 py-3 transition hover:bg-slate-50"
          >
            <p className="text-sm font-semibold text-slate-900">
              Calculadora de preco de produto
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Descubra preco final, lucro por unidade e custo total com taxas.
            </p>
          </Link>
          <Link
            href="/precificacao/servico"
            className="rounded-xl border border-[var(--border)] bg-white px-4 py-3 transition hover:bg-slate-50"
          >
            <p className="text-sm font-semibold text-slate-900">
              Calculadora de preco de servico
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Calcule preco final, lucro total e custo do servico com base em horas e despesas.
            </p>
          </Link>
        </div>
      </section>

      <section id="dev" className="glass-card p-5 sm:p-6">
        <h2 className="text-xl font-semibold text-slate-900">Ferramentas para dev</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Utilitarios rapidos para formatacao, validacao e apoio no dia a dia.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {devTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="rounded-xl border border-[var(--border)] bg-white px-4 py-3 transition hover:bg-slate-50"
            >
              <p className="text-sm font-semibold text-slate-900">{tool.label}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{tool.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="conversores" className="glass-card p-5 sm:p-6">
        <h2 className="text-xl font-semibold text-slate-900">Conversores</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Conversoes praticas para agilizar tarefas comuns no desenvolvimento.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {converters.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="rounded-xl border border-[var(--border)] bg-white px-4 py-3 transition hover:bg-slate-50"
            >
              <p className="text-sm font-semibold text-slate-900">{tool.label}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{tool.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="tools" className="glass-card p-5 sm:p-6">
        <h2 className="text-xl font-semibold text-slate-900">Tools</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Ferramentas simples de alta utilizacao para tarefas rapidas do dia a dia.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {utilityTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="rounded-xl border border-[var(--border)] bg-white px-4 py-3 transition hover:bg-slate-50"
            >
              <p className="text-sm font-semibold text-slate-900">{tool.label}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{tool.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
