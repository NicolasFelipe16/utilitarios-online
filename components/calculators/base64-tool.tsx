"use client";

import { useRef, useState } from "react";

function encodeBase64(input: string) {
  const bytes = new TextEncoder().encode(input);
  let binary = "";

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary);
}

function decodeBase64(input: string) {
  const sanitized = input.replace(/\s+/g, "").trim();

  if (!sanitized) {
    throw new Error("Cole um texto ou Base64 para continuar.");
  }

  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(sanitized) || sanitized.length % 4 !== 0) {
    throw new Error("Base64 invalido. Revise o conteudo e tente novamente.");
  }

  const binary = atob(sanitized);
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));

  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

export function Base64Tool() {
  const [inputValue, setInputValue] = useState("Utilitarios Online");
  const [outputValue, setOutputValue] = useState("VXRpbGl0YXJpb3MgT25saW5l");
  const [errorMessage, setErrorMessage] = useState("");
  const [copyLabel, setCopyLabel] = useState("Copiar resultado");
  const outputRef = useRef<HTMLDivElement>(null);

  const handleEncode = () => {
    if (!inputValue.trim()) {
      setOutputValue("");
      setErrorMessage("Cole um texto para converter em Base64.");
      outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    try {
      setOutputValue(encodeBase64(inputValue));
      setErrorMessage("");
      setCopyLabel("Copiar resultado");
      outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setOutputValue("");
      setErrorMessage("Nao foi possivel converter o texto em Base64.");
      outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleDecode = () => {
    try {
      setOutputValue(decodeBase64(inputValue));
      setErrorMessage("");
      setCopyLabel("Copiar resultado");
      outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (error) {
      setOutputValue("");
      setErrorMessage(
        error instanceof Error ? error.message : "Base64 invalido. Revise o conteudo e tente novamente.",
      );
      outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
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
            Base64 Encoder and Decoder
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Converta texto para Base64 ou decodifique uma string Base64 de forma rapida,
            direta e localmente no navegador.
          </p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
            <h2 className="text-base font-semibold text-slate-900">Entrada</h2>
            <label className="mt-4 flex flex-col gap-2 text-sm font-semibold text-slate-800">
              Cole texto ou Base64
              <span className="input-shell px-1.5 py-1.5 transition">
                <textarea
                  value={inputValue}
                  onChange={(event) => setInputValue(event.target.value)}
                  placeholder="Ex: Hello world ou SGVsbG8gd29ybGQ="
                  spellCheck={false}
                  className="ui-input min-h-[220px] w-full resize-y rounded-lg border-0 bg-transparent px-3 py-3 font-mono text-sm outline-none"
                />
              </span>
            </label>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleEncode}
                className="ui-button-primary inline-flex min-h-12 w-full items-center justify-center rounded-xl px-5 py-3 text-base font-semibold transition duration-150 active:translate-y-px"
              >
                Encode
              </button>
              <button
                type="button"
                onClick={handleDecode}
                className="ui-button-secondary inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[var(--border)] px-5 py-3 text-base font-semibold transition duration-150 active:translate-y-px"
              >
                Decode
              </button>
            </div>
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
                <h2 className="mt-2 text-lg font-semibold text-slate-950">Resultado convertido</h2>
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
                <pre className="max-h-[320px] overflow-auto whitespace-pre-wrap break-words p-4 font-mono text-sm leading-6 text-slate-900">
                  <code>{outputValue || "Seu resultado convertido vai aparecer aqui."}</code>
                </pre>
              </div>
            )}

            <p className="mt-3 text-sm text-slate-600">
              Conversao feita localmente no navegador, sem envio de dados para servidor.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
