"use client";

import { useMemo, useState } from "react";
import { ResultValue } from "@/components/ui/result-value";

function countWords(text: string) {
  const matches = text.trim().match(/\S+/g);
  return matches ? matches.length : 0;
}

function countSentences(text: string) {
  const matches = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  return matches ? matches.map((item) => item.trim()).filter(Boolean).length : 0;
}

function estimateReadingTime(words: number) {
  if (words <= 0) {
    return "0 min";
  }

  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min`;
}

export function WordCounterTool() {
  const [text, setText] = useState(
    "Cole aqui um texto para ver a contagem de palavras, caracteres e frases em tempo real.",
  );

  const stats = useMemo(() => {
    const words = countWords(text);
    const charactersWithSpaces = text.length;
    const charactersWithoutSpaces = text.replace(/\s/g, "").length;
    const sentences = countSentences(text);

    return {
      words,
      charactersWithSpaces,
      charactersWithoutSpaces,
      sentences,
      readingTime: estimateReadingTime(words),
    };
  }, [text]);

  return (
    <section className="space-y-4">
      <div className="glass-card p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Contador de palavras
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Cole ou escreva seu texto para contar palavras, caracteres e frases
            imediatamente, sem cadastro e sem etapas extras.
          </p>
        </div>

        <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-800">
            Texto para analisar
            <span className="input-shell px-1.5 py-1.5 transition">
              <textarea
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Cole aqui o texto que voce quer analisar."
                className="ui-input min-h-[220px] w-full resize-y rounded-lg border-0 bg-transparent px-3 py-3 text-base outline-none"
              />
            </span>
          </label>

          <div className="mt-4 rounded-xl border border-[#bfdbfe] bg-[var(--accent-soft)] p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-dark)]">
              Resultado principal
            </p>
            <ResultValue value={`${stats.words} palavras`} />
            <p className="mt-2 text-sm text-slate-600">
              Atualizacao automatica conforme voce digita ou cola o texto.
            </p>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard label="Caracteres" value={String(stats.charactersWithSpaces)} />
            <MetricCard label="Sem espacos" value={String(stats.charactersWithoutSpaces)} />
            <MetricCard label="Frases" value={String(stats.sentences)} />
            <MetricCard label="Leitura" value={stats.readingTime} />
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white p-4">
      <p className="text-sm text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-2xl font-bold tracking-tight text-slate-950">{value}</p>
    </div>
  );
}
