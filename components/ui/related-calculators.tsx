import Link from "next/link";

type ToolCategory = "calculadoras" | "precificacao" | "dev" | "conversores" | "tools";

type ToolLink = {
  href: string;
  label: string;
  category: ToolCategory;
};

const tools: ToolLink[] = [
  {
    href: "/calculadoras/financiamento-veiculo",
    label: "Calculadora de Financiamento de Veiculo",
    category: "calculadoras",
  },
  {
    href: "/calculadoras/juros-compostos",
    label: "Calculadora de Juros Compostos",
    category: "calculadoras",
  },
  {
    href: "/calculadoras/simulador-investimento",
    label: "Simulador de Investimento",
    category: "calculadoras",
  },
  {
    href: "/calculadoras/margem-lucro",
    label: "Calculadora de Margem de Lucro",
    category: "calculadoras",
  },
  {
    href: "/precificacao/freelancer",
    label: "Calculadora de Preco para Freelancer",
    category: "precificacao",
  },
  {
    href: "/precificacao/produto",
    label: "Calculadora de Preco de Produto",
    category: "precificacao",
  },
  {
    href: "/precificacao/servico",
    label: "Calculadora de Preco de Servico",
    category: "precificacao",
  },
  {
    href: "/dev/json-formatter",
    label: "JSON Formatter",
    category: "dev",
  },
  {
    href: "/dev/sql-formatter",
    label: "SQL Formatter",
    category: "dev",
  },
  {
    href: "/dev/base64",
    label: "Base64 Encoder and Decoder",
    category: "dev",
  },
  {
    href: "/dev/timestamp",
    label: "Unix Timestamp Converter",
    category: "dev",
  },
  {
    href: "/conversores/css",
    label: "Conversor de Unidades CSS",
    category: "conversores",
  },
  {
    href: "/conversores/base-numerica",
    label: "Conversor de Bases Numericas",
    category: "conversores",
  },
  {
    href: "/conversores/fisica",
    label: "Conversor de Unidades Fisicas",
    category: "conversores",
  },
  {
    href: "/tools/contador-palavras",
    label: "Contador de Palavras",
    category: "tools",
  },
  {
    href: "/tools/sorteador",
    label: "Sorteador de Numeros e Nomes",
    category: "tools",
  },
  {
    href: "/tools/cpf-cnpj",
    label: "Gerador de CPF e CNPJ",
    category: "tools",
  },
];

const secondaryLinksByRoute: Record<string, string[]> = {
  "/calculadoras/financiamento-veiculo": [
    "/precificacao/produto",
    "/calculadoras/margem-lucro",
  ],
  "/calculadoras/juros-compostos": [
    "/calculadoras/simulador-investimento",
    "/precificacao/freelancer",
  ],
  "/calculadoras/simulador-investimento": [
    "/calculadoras/juros-compostos",
    "/precificacao/freelancer",
  ],
  "/calculadoras/margem-lucro": [
    "/precificacao/produto",
    "/precificacao/servico",
  ],
  "/precificacao/freelancer": [
    "/calculadoras/simulador-investimento",
    "/tools/contador-palavras",
  ],
  "/precificacao/produto": [
    "/calculadoras/margem-lucro",
    "/precificacao/servico",
  ],
  "/precificacao/servico": [
    "/precificacao/freelancer",
    "/calculadoras/margem-lucro",
  ],
  "/dev/json-formatter": [
    "/dev/base64",
    "/dev/sql-formatter",
  ],
  "/dev/sql-formatter": [
    "/dev/json-formatter",
    "/dev/timestamp",
  ],
  "/dev/base64": [
    "/dev/json-formatter",
    "/dev/timestamp",
  ],
  "/dev/timestamp": [
    "/dev/json-formatter",
    "/dev/base64",
  ],
  "/conversores/css": [
    "/dev/json-formatter",
    "/dev/base64",
  ],
  "/conversores/base-numerica": [
    "/dev/base64",
    "/dev/timestamp",
  ],
  "/conversores/fisica": [
    "/tools/contador-palavras",
    "/tools/sorteador",
  ],
  "/tools/contador-palavras": [
    "/tools/cpf-cnpj",
    "/dev/json-formatter",
  ],
  "/tools/sorteador": [
    "/tools/cpf-cnpj",
    "/tools/contador-palavras",
  ],
  "/tools/cpf-cnpj": [
    "/tools/contador-palavras",
    "/dev/json-formatter",
  ],
};

function findTool(href: string) {
  return tools.find((tool) => tool.href === href);
}

function getPrimaryLinks(currentPath: string, category: ToolCategory) {
  return tools.filter((tool) => tool.category === category && tool.href !== currentPath);
}

function getSecondaryLinks(currentPath: string) {
  const candidates = secondaryLinksByRoute[currentPath] || [];

  return candidates
    .map((href) => findTool(href))
    .filter((tool): tool is ToolLink => Boolean(tool))
    .slice(0, 3);
}

export function RelatedCalculators({ currentPath }: { currentPath: string }) {
  const currentTool = findTool(currentPath);

  if (!currentTool) {
    return null;
  }

  const primaryLinks = getPrimaryLinks(currentPath, currentTool.category);
  const secondaryLinks = getSecondaryLinks(currentPath);

  return (
    <section className="rounded-2xl border border-[#bfdbfe] bg-[var(--accent-soft)] p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-dark)]">
        Navegacao relacionada
      </p>
      <h2 className="mt-2 text-xl font-semibold text-slate-950">
        Ferramentas relacionadas
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-600">
        Atalhos para ferramentas do mesmo grupo, com foco em continuidade de uso e contexto
        semelhante.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {primaryLinks.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="rounded-xl border border-white/80 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-[#93c5fd] hover:bg-slate-50"
          >
            {tool.label}
          </Link>
        ))}
      </div>

      {secondaryLinks.length > 0 ? (
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-slate-900">Outras ferramentas uteis</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {secondaryLinks.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="rounded-full border border-white/80 bg-white px-3 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:border-[#93c5fd] hover:bg-slate-50"
              >
                {tool.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
