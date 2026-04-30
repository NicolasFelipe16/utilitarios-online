"use client";

import { useState } from "react";
import { ResultValue } from "@/components/ui/result-value";

type DocumentType = "cpf" | "cnpj";

function randomDigit() {
  return Math.floor(Math.random() * 10);
}

function calculateCpfDigit(base: number[]) {
  const sum = base.reduce((accumulator, digit, index) => accumulator + digit * (base.length + 1 - index), 0);
  const remainder = (sum * 10) % 11;
  return remainder === 10 ? 0 : remainder;
}

function generateCpf() {
  const base = Array.from({ length: 9 }, randomDigit);
  const firstDigit = calculateCpfDigit(base);
  const secondDigit = calculateCpfDigit([...base, firstDigit]);
  return [...base, firstDigit, secondDigit].join("");
}

function calculateCnpjDigit(base: number[], weights: number[]) {
  const sum = base.reduce((accumulator, digit, index) => accumulator + digit * weights[index], 0);
  const remainder = sum % 11;
  return remainder < 2 ? 0 : 11 - remainder;
}

function generateCnpj() {
  const base = Array.from({ length: 12 }, randomDigit);
  const firstDigit = calculateCnpjDigit(base, [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  const secondDigit = calculateCnpjDigit(
    [...base, firstDigit],
    [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2],
  );
  return [...base, firstDigit, secondDigit].join("");
}

function validateQuantity(value: string) {
  const parsed = Number.parseInt(value || "1", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

function formatCpf(value: string) {
  return value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
}

function formatCnpj(value: string) {
  return value.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5");
}

function sanitizeQuantity(value: string) {
  const cleaned = value.replace(/[^\d]/g, "");
  return cleaned.replace(/^0+(?=\d)/, "") || (cleaned.includes("0") ? "0" : "");
}

export function CpfCnpjGeneratorTool() {
  const [documentType, setDocumentType] = useState<DocumentType>("cpf");
  const [formatted, setFormatted] = useState(true);
  const [quantity, setQuantity] = useState("1");
  const [results, setResults] = useState<string[]>(["529.982.247-25"]);
  const [copyLabel, setCopyLabel] = useState("Copiar");

  const runGenerate = () => {
    const parsedQuantity = validateQuantity(quantity);
    const generated = Array.from({ length: parsedQuantity }, () => {
      const rawValue = documentType === "cpf" ? generateCpf() : generateCnpj();

      if (!formatted) {
        return rawValue;
      }

      return documentType === "cpf" ? formatCpf(rawValue) : formatCnpj(rawValue);
    });

    setResults(generated);
    setCopyLabel("Copiar");
  };

  const handleCopy = async () => {
    if (results.length === 0) {
      return;
    }

    try {
      await navigator.clipboard.writeText(results.join("\n"));
      setCopyLabel("Copiado");
      window.setTimeout(() => {
        setCopyLabel("Copiar");
      }, 1600);
    } catch {
      setCopyLabel("Falha ao copiar");
      window.setTimeout(() => {
        setCopyLabel("Copiar");
      }, 1600);
    }
  };

  const resultTitle = documentType === "cpf" ? "CPF gerado" : "CNPJ gerado";

  return (
    <section className="space-y-4">
      <div className="glass-card p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Gerador de CPF e CNPJ
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Gere CPFs e CNPJs validos para fins de teste e desenvolvimento, sem relacao
            com pessoas ou empresas reais.
          </p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-semibold text-slate-800">
                Tipo de documento
                <span className="input-shell px-1.5 py-1.5 transition">
                  <select
                    value={documentType}
                    onChange={(event) => setDocumentType(event.target.value as DocumentType)}
                    className="ui-input w-full rounded-lg border-0 bg-transparent px-3 py-3 text-base outline-none"
                  >
                    <option value="cpf">CPF</option>
                    <option value="cnpj">CNPJ</option>
                  </select>
                </span>
              </label>

              <label className="flex flex-col gap-2 text-sm font-semibold text-slate-800">
                Quantidade
                <span className="input-shell px-1.5 py-1.5 transition">
                  <input
                    value={quantity}
                    onChange={(event) => setQuantity(sanitizeQuantity(event.target.value))}
                    placeholder="Ex: 1"
                    inputMode="numeric"
                    className="ui-input w-full rounded-lg border-0 bg-transparent px-3 py-3 text-base outline-none"
                  />
                </span>
              </label>
            </div>

            <label className="mt-4 flex items-center gap-2 text-sm font-semibold text-slate-800">
              <input
                type="checkbox"
                checked={formatted}
                onChange={(event) => setFormatted(event.target.checked)}
                className="h-4 w-4 rounded border-[var(--border)]"
              />
              Exibir com formatacao
            </label>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={runGenerate}
                className="ui-button-primary inline-flex min-h-12 items-center justify-center rounded-xl px-5 py-3 text-base font-semibold transition duration-150 active:translate-y-px"
              >
                Gerar
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="ui-button-secondary inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--border)] px-5 py-3 text-base font-semibold transition duration-150 active:translate-y-px"
              >
                {copyLabel}
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-orange-200 bg-[var(--danger-soft)] px-4 py-3 text-sm text-orange-950">
              Os documentos gerados sao ficticios e devem ser usados apenas para testes.
            </div>
          </div>

          <div className="rounded-xl border border-[#bfdbfe] bg-[var(--accent-soft)] p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-dark)]">
              {resultTitle}
            </p>
            <ResultValue
              value={
                results.length > 0
                  ? results.join(", ")
                  : documentType === "cpf"
                    ? "CPF sera exibido aqui"
                    : "CNPJ sera exibido aqui"
              }
            />
            <p className="mt-2 text-sm text-slate-600">
              {results.length > 1
                ? `${results.length} documentos gerados em sequencia para copiar rapidamente.`
                : "Numero valido gerado automaticamente para ambiente de desenvolvimento."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
