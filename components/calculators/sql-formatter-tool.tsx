"use client";

import { useMemo, useRef, useState } from "react";

const BREAK_KEYWORDS = [
  "SELECT",
  "FROM",
  "WHERE",
  "GROUP BY",
  "ORDER BY",
  "HAVING",
  "LIMIT",
  "OFFSET",
  "INNER JOIN",
  "LEFT JOIN",
  "RIGHT JOIN",
  "FULL JOIN",
  "CROSS JOIN",
  "JOIN",
  "ON",
  "AND",
  "OR",
  "UNION",
  "UNION ALL",
  "VALUES",
  "SET",
];

function escapeKeyword(keyword: string) {
  return keyword.replace(/\s+/g, "\\s+");
}

function normalizeSql(input: string) {
  return input.replace(/\s+/g, " ").trim();
}

function formatSqlValue(input: string) {
  if (!input.trim()) {
    return {
      formatted: "",
      error: "Cole uma query SQL para formatar.",
    };
  }

  const normalized = normalizeSql(input);

  if (!normalized) {
    return {
      formatted: "",
      error: "Cole uma query SQL para formatar.",
    };
  }

  let formatted = normalized;

  for (const keyword of [...BREAK_KEYWORDS].sort((a, b) => b.length - a.length)) {
    const expression = new RegExp(`\\b${escapeKeyword(keyword)}\\b`, "gi");
    formatted = formatted.replace(expression, `\n${keyword}`);
  }

  formatted = formatted
    .replace(/\s*,\s*/g, ",\n  ")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .replace(/\n{2,}/g, "\n")
    .trim();

  const lines = formatted.split("\n").map((line, index) => {
    const trimmed = line.trim();

    if (index === 0) {
      return trimmed;
    }

    if (/^(AND|OR|ON)\b/.test(trimmed)) {
      return `  ${trimmed}`;
    }

    if (/^(INNER JOIN|LEFT JOIN|RIGHT JOIN|FULL JOIN|CROSS JOIN|JOIN)\b/.test(trimmed)) {
      return trimmed;
    }

    if (/^[^A-Z]/.test(trimmed)) {
      return `  ${trimmed}`;
    }

    return trimmed;
  });

  return {
    formatted: lines.join("\n"),
    error: "",
  };
}

export function SqlFormatterTool() {
  const [inputValue, setInputValue] = useState(
    "select id, nome, email from usuarios where ativo = 1 and cidade = 'Sao Paulo' order by nome",
  );
  const [outputValue, setOutputValue] = useState(
    "SELECT id,\n  nome,\n  email\nFROM usuarios\nWHERE ativo = 1\n  AND cidade = 'Sao Paulo'\nORDER BY nome",
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [copyLabel, setCopyLabel] = useState("Copiar resultado");
  const outputRef = useRef<HTMLDivElement>(null);
  const preview = useMemo(() => formatSqlValue(inputValue), [inputValue]);

  const handleFormat = () => {
    if (preview.error) {
      setOutputValue("");
      setErrorMessage(preview.error);
      outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    setOutputValue(preview.formatted);
    setErrorMessage("");
    setCopyLabel("Copiar resultado");
    outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCopy = async () => {
    if (!outputValue || errorMessage) {
      return;
    }

    try {
      await navigator.clipboard.writeText(outputValue);
      setCopyLabel("Copiado");
      window.setTimeout(() => {
        setCopyLabel("Copiar resultado");
      }, 1600);
    } catch {
      setCopyLabel("Falha ao copiar");
      window.setTimeout(() => {
        setCopyLabel("Copiar resultado");
      }, 1600);
    }
  };

  return (
    <section className="space-y-4">
      <div className="glass-card p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            SQL Formatter
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Cole uma query SQL bruta e deixe o texto mais legivel com quebras de linha e
            palavras-chave organizadas automaticamente.
          </p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
            <h2 className="text-base font-semibold text-slate-900">SQL de entrada</h2>
            <label className="mt-4 flex flex-col gap-2 text-sm font-semibold text-slate-800">
              Cole a query bruta
              <span className="input-shell px-1.5 py-1.5 transition">
                <textarea
                  value={inputValue}
                  onChange={(event) => setInputValue(event.target.value)}
                  placeholder="Ex: select id, nome from usuarios where ativo = 1"
                  spellCheck={false}
                  className="ui-input min-h-[220px] w-full resize-y rounded-lg border-0 bg-transparent px-3 py-3 font-mono text-sm outline-none"
                />
              </span>
            </label>

            <button
              type="button"
              onClick={handleFormat}
              className="ui-button-primary mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-xl px-5 py-3 text-base font-semibold transition duration-150 active:translate-y-px"
            >
              Formatar SQL
            </button>
          </div>

          <div
            ref={outputRef}
            className="rounded-xl border border-[#bfdbfe] bg-[var(--accent-soft)] p-4 sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-dark)]">
                  Saida
                </p>
                <h2 className="mt-2 text-lg font-semibold text-slate-950">SQL formatado</h2>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                disabled={!outputValue || !!errorMessage}
                className="ui-button-secondary inline-flex min-h-10 items-center justify-center rounded-lg border border-[var(--border)] px-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50"
              >
                {copyLabel}
              </button>
            </div>

            {errorMessage ? (
              <div className="mt-4 rounded-xl border border-orange-200 bg-[var(--danger-soft)] px-4 py-3 text-sm text-orange-950">
                {errorMessage}
              </div>
            ) : (
              <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border)] bg-white">
                <pre className="max-h-[320px] overflow-auto p-4 font-mono text-sm leading-6 text-slate-900">
                  <code>{outputValue || "Seu SQL formatado vai aparecer aqui."}</code>
                </pre>
              </div>
            )}

            <p className="mt-3 text-sm text-slate-600">
              Formatacao feita localmente no navegador para uso rapido no dia a dia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
