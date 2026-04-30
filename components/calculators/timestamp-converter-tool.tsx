"use client";

import { useMemo, useState } from "react";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function toDatetimeLocalValue(date: Date) {
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

function formatReadableDate(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "full",
    timeStyle: "medium",
  }).format(date);
}

function parseTimestampValue(value: string) {
  const normalized = value.trim();

  if (!normalized) {
    return {
      result: "",
      error: "",
    };
  }

  if (!/^-?\d+$/.test(normalized)) {
    return {
      result: "",
      error: "Informe apenas numeros inteiros no timestamp Unix.",
    };
  }

  const numericValue = Number(normalized);

  if (!Number.isFinite(numericValue)) {
    return {
      result: "",
      error: "Timestamp invalido. Revise o valor informado.",
    };
  }

  const timestampMs = normalized.length <= 10 ? numericValue * 1000 : numericValue;
  const date = new Date(timestampMs);

  if (Number.isNaN(date.getTime())) {
    return {
      result: "",
      error: "Timestamp invalido. Revise o valor informado.",
    };
  }

  return {
    result: `${formatReadableDate(date)} (${Intl.DateTimeFormat().resolvedOptions().timeZone})`,
    error: "",
  };
}

function parseDatetimeValue(value: string) {
  const normalized = value.trim();

  if (!normalized) {
    return {
      result: "",
      error: "",
    };
  }

  const date = new Date(normalized);

  if (Number.isNaN(date.getTime())) {
    return {
      result: "",
      error: "Data/hora invalida. Use o campo padrao para selecionar um valor valido.",
    };
  }

  return {
    result: String(Math.floor(date.getTime() / 1000)),
    error: "",
  };
}

export function TimestampConverterTool() {
  const [timestampValue, setTimestampValue] = useState("1714406400");
  const [datetimeValue, setDatetimeValue] = useState("2024-04-29T12:00");
  const [copyLabel, setCopyLabel] = useState("Copiar resultado");

  const timestampPreview = useMemo(() => parseTimestampValue(timestampValue), [timestampValue]);
  const datetimePreview = useMemo(() => parseDatetimeValue(datetimeValue), [datetimeValue]);

  const handleTimestampChange = (value: string) => {
    const sanitized = value.replace(/[^\d-]/g, "");
    const normalized = sanitized.startsWith("-")
      ? `-${sanitized.slice(1).replace(/-/g, "")}`
      : sanitized.replace(/-/g, "");

    setTimestampValue(normalized);

    if (/^-?\d+$/.test(normalized) && normalized.trim()) {
      const numericValue = Number(normalized);
      const timestampMs = normalized.length <= 10 ? numericValue * 1000 : numericValue;
      const date = new Date(timestampMs);

      if (!Number.isNaN(date.getTime())) {
        setDatetimeValue(toDatetimeLocalValue(date));
      }
    }
  };

  const handleDatetimeChange = (value: string) => {
    setDatetimeValue(value);

    const parsed = new Date(value);

    if (!Number.isNaN(parsed.getTime())) {
      setTimestampValue(String(Math.floor(parsed.getTime() / 1000)));
    }
  };

  const handleCopy = async (value: string) => {
    if (!value) {
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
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
            Unix Timestamp Converter
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Converta timestamp Unix para data legivel ou transforme data e hora local em
            timestamp em tempo real.
          </p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
            <h2 className="text-base font-semibold text-slate-900">Timestamp Unix</h2>
            <label className="mt-4 flex flex-col gap-2 text-sm font-semibold text-slate-800">
              Digite o timestamp
              <span className="input-shell px-1.5 py-1.5 transition">
                <input
                  value={timestampValue}
                  onChange={(event) => handleTimestampChange(event.target.value)}
                  placeholder="Ex: 1714406400"
                  inputMode="numeric"
                  className="ui-input w-full rounded-lg border-0 bg-transparent px-3 py-3 font-mono text-sm outline-none"
                />
              </span>
            </label>

            <div className="mt-4 rounded-xl border border-[var(--border)] bg-white p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-dark)]">
                    Resultado
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-slate-950">Data e hora local</h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(timestampPreview.result)}
                  disabled={!timestampPreview.result || !!timestampPreview.error}
                  className="ui-button-secondary inline-flex min-h-10 items-center justify-center rounded-lg border border-[var(--border)] px-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {copyLabel}
                </button>
              </div>

              {timestampPreview.error ? (
                <div className="mt-4 rounded-xl border border-orange-200 bg-[var(--danger-soft)] px-4 py-3 text-sm text-orange-950">
                  {timestampPreview.error}
                </div>
              ) : (
                <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--accent-soft)] px-4 py-3">
                  <p className="text-sm text-slate-900">
                    {timestampPreview.result || "A conversao da data vai aparecer aqui."}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-[#bfdbfe] bg-[var(--accent-soft)] p-4 sm:p-5">
            <h2 className="text-base font-semibold text-slate-900">Data e hora</h2>
            <label className="mt-4 flex flex-col gap-2 text-sm font-semibold text-slate-800">
              Selecione a data local
              <span className="input-shell px-1.5 py-1.5 transition">
                <input
                  type="datetime-local"
                  value={datetimeValue}
                  onChange={(event) => handleDatetimeChange(event.target.value)}
                  className="ui-input w-full rounded-lg border-0 bg-transparent px-3 py-3 text-sm outline-none"
                />
              </span>
            </label>

            <div className="mt-4 rounded-xl border border-[var(--border)] bg-white p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-dark)]">
                    Resultado
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-slate-950">Timestamp Unix</h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(datetimePreview.result)}
                  disabled={!datetimePreview.result || !!datetimePreview.error}
                  className="ui-button-secondary inline-flex min-h-10 items-center justify-center rounded-lg border border-[var(--border)] px-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {copyLabel}
                </button>
              </div>

              {datetimePreview.error ? (
                <div className="mt-4 rounded-xl border border-orange-200 bg-[var(--danger-soft)] px-4 py-3 text-sm text-orange-950">
                  {datetimePreview.error}
                </div>
              ) : (
                <div className="mt-4 rounded-xl border border-[var(--border)] bg-white px-4 py-3">
                  <p className="font-mono text-sm text-slate-900">
                    {datetimePreview.result || "O timestamp convertido vai aparecer aqui."}
                  </p>
                </div>
              )}
            </div>

            <p className="mt-3 text-sm text-slate-600">
              Timezone local detectado automaticamente:{" "}
              <span className="font-semibold">{Intl.DateTimeFormat().resolvedOptions().timeZone}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
