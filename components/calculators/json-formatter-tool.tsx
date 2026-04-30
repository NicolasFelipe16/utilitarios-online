"use client";

import { useMemo, useRef, useState } from "react";

function formatJsonValue(input: string) {
  if (!input.trim()) {
    return {
      formatted: "",
      error: "",
    };
  }

  try {
    const parsed = JSON.parse(input);

    return {
      formatted: JSON.stringify(parsed, null, 2),
      error: "",
    };
  } catch {
    return {
      formatted: "",
      error: "JSON invalido. Revise chaves, aspas e virgulas para continuar.",
    };
  }
}

export function JsonFormatterTool() {
  const [inputValue, setInputValue] = useState('{\n  "nome": "Utilitarios Online",\n  "ativo": true\n}');
  const [outputValue, setOutputValue] = useState('{\n  "nome": "Utilitarios Online",\n  "ativo": true\n}');
  const [errorMessage, setErrorMessage] = useState("");
  const [copyLabel, setCopyLabel] = useState("Copiar resultado");
  const outputRef = useRef<HTMLDivElement>(null);
  const preview = useMemo(() => formatJsonValue(inputValue), [inputValue]);

  const handleFormat = () => {
    if (!inputValue.trim()) {
      setOutputValue("");
      setErrorMessage("");
      return;
    }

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
            JSON Formatter
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Cole um JSON bruto, valide a estrutura e veja o conteudo formatado com indentacao
            pronta para leitura.
          </p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
            <h2 className="text-base font-semibold text-slate-900">JSON de entrada</h2>
            <label className="mt-4 flex flex-col gap-2 text-sm font-semibold text-slate-800">
              Cole o JSON bruto
              <span className="input-shell px-1.5 py-1.5 transition">
                <textarea
                  value={inputValue}
                  onChange={(event) => setInputValue(event.target.value)}
                  placeholder='Ex: {"nome":"Joao","ativo":true}'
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
              Formatar JSON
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
                <h2 className="mt-2 text-lg font-semibold text-slate-950">JSON formatado</h2>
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
                  <code>{outputValue || "Seu JSON formatado vai aparecer aqui."}</code>
                </pre>
              </div>
            )}

            <p className="mt-3 text-sm text-slate-600">
              Estrutura validada localmente no navegador, sem enviar dados para servidor.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
