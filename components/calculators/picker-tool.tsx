"use client";

import { useMemo, useState } from "react";
import { ResultValue } from "@/components/ui/result-value";

type Mode = "numbers" | "names";

type NumberForm = {
  min: string;
  max: string;
  quantity: string;
  allowDecimals: boolean;
};

type NameEntry = {
  id: number;
  value: string;
};

const initialNumbers: NumberForm = {
  min: "1",
  max: "100",
  quantity: "1",
  allowDecimals: false,
};

function sanitizeIntegerInput(value: string) {
  const cleaned = value.replace(/[^\d-]/g, "");
  const hasNegative = cleaned.startsWith("-");
  const unsigned = hasNegative ? cleaned.slice(1) : cleaned;
  const digits = unsigned.replace(/-/g, "");
  const compact = digits.replace(/^0+(?=\d)/, "") || (digits.includes("0") ? "0" : "");

  return `${hasNegative ? "-" : ""}${compact}`;
}

function parseInteger(value: string) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : NaN;
}

function sanitizeDecimalInput(value: string) {
  const cleaned = value.replace(/[^\d,.-]/g, "");
  const hasNegative = cleaned.startsWith("-");
  const unsigned = hasNegative ? cleaned.slice(1) : cleaned;
  const normalized = unsigned
    .replace(/-/g, "")
    .replace(/\./g, ",")
    .replace(/,{2,}/g, ",");
  const [integerPart = "", ...rest] = normalized.split(",");
  const compactInteger = integerPart.replace(/^0+(?=\d)/, "") || (integerPart.includes("0") ? "0" : "");
  const decimalPart = rest.join("");

  return `${hasNegative ? "-" : ""}${compactInteger}${decimalPart ? `,${decimalPart}` : ""}`;
}

function parseDecimal(value: string) {
  const normalized = value.replace(",", ".").trim();
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : NaN;
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomDecimal(min: number, max: number) {
  return Number((Math.random() * (max - min) + min).toFixed(2));
}

export function PickerTool() {
  const [mode, setMode] = useState<Mode>("numbers");
  const [numbers, setNumbers] = useState<NumberForm>(initialNumbers);
  const [names, setNames] = useState<NameEntry[]>([
    { id: 1, value: "Ana" },
    { id: 2, value: "Bruno" },
    { id: 3, value: "Carla" },
    { id: 4, value: "Diego" },
  ]);
  const [nameQuantity, setNameQuantity] = useState("1");
  const [results, setResults] = useState<string[]>(["42"]);
  const [resultTitle, setResultTitle] = useState("Numero sorteado");
  const [errorMessage, setErrorMessage] = useState("");

  const parsedNames = useMemo(
    () => names.map((item) => item.value.trim()).filter(Boolean),
    [names],
  );

  const runNumberDraw = () => {
    const min = numbers.allowDecimals ? parseDecimal(numbers.min) : parseInteger(numbers.min);
    const max = numbers.allowDecimals ? parseDecimal(numbers.max) : parseInteger(numbers.max);
    const quantity = Math.max(parseInteger(numbers.quantity), 1);

    if (!Number.isFinite(min) || !Number.isFinite(max) || !Number.isFinite(quantity)) {
      setErrorMessage("Preencha minimo, maximo e quantidade com numeros validos.");
      setResults([]);
      return;
    }

    if (min > max) {
      setErrorMessage("O numero minimo precisa ser menor ou igual ao numero maximo.");
      setResults([]);
      return;
    }

    const totalAvailable = numbers.allowDecimals ? Infinity : max - min + 1;

    if (!numbers.allowDecimals && quantity > totalAvailable) {
      setErrorMessage("A quantidade nao pode ser maior que o total de numeros disponiveis no intervalo.");
      setResults([]);
      return;
    }

    const drawn = new Set<string>();

    while (drawn.size < quantity) {
      const value = numbers.allowDecimals ? randomDecimal(min, max).toFixed(2).replace(".", ",") : String(randomInt(min, max));
      drawn.add(value);
    }

    const values = Array.from(drawn);
    setResults(values);
    setResultTitle(values.length === 1 ? "Numero sorteado" : "Numeros sorteados");
    setErrorMessage("");
  };

  const runNameDraw = () => {
    const quantity = Math.max(parseInteger(nameQuantity), 1);

    if (parsedNames.length === 0) {
      setErrorMessage("Adicione pelo menos um nome para fazer o sorteio.");
      setResults([]);
      return;
    }

    if (!Number.isFinite(quantity)) {
      setErrorMessage("Informe uma quantidade valida de resultados para o sorteio.");
      setResults([]);
      return;
    }

    if (quantity > parsedNames.length) {
      setErrorMessage("A quantidade nao pode ser maior que o total de nomes disponiveis.");
      setResults([]);
      return;
    }

    const shuffled = [...parsedNames].sort(() => Math.random() - 0.5);
    const winners = shuffled.slice(0, quantity);

    setResults(winners);
    setResultTitle(winners.length === 1 ? "Nome sorteado" : "Nomes sorteados");
    setErrorMessage("");
  };

  const runDraw = () => {
    if (mode === "numbers") {
      runNumberDraw();
      return;
    }

    runNameDraw();
  };

  const handleModeChange = (nextMode: Mode) => {
    setMode(nextMode);
    setErrorMessage("");

    if (nextMode === "numbers") {
      setResults([]);
      setResultTitle("Numero sorteado");
      return;
    }

    setResults([]);
    setResultTitle("Nome sorteado");
  };

  const addName = () => {
    setNames((current) => [
      ...current,
      {
        id: Date.now(),
        value: "",
      },
    ]);
  };

  const updateName = (id: number, value: string) => {
    setNames((current) =>
      current.map((item) => (item.id === id ? { ...item, value } : item)),
    );
  };

  const removeName = (id: number) => {
    setNames((current) => (current.length > 1 ? current.filter((item) => item.id !== id) : current));
  };

  return (
    <section className="space-y-4">
      <div className="glass-card p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Sorteador de numeros e nomes
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Escolha entre sortear numeros dentro de um intervalo ou selecionar um nome a
            partir de uma lista, tudo de forma rapida e direta.
          </p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
            <div className="flex flex-wrap gap-2">
            <ModeButton
              isActive={mode === "numbers"}
              onClick={() => handleModeChange("numbers")}
              label="Numeros"
            />
            <ModeButton
              isActive={mode === "names"}
              onClick={() => handleModeChange("names")}
              label="Nomes"
            />
            </div>

            {mode === "numbers" ? (
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <InputField
                  label="Numero minimo"
                  value={numbers.min}
                  placeholder="Ex: 1"
                  onChange={(value) =>
                    setNumbers((current) => ({
                      ...current,
                      min: current.allowDecimals ? sanitizeDecimalInput(value) : sanitizeIntegerInput(value),
                    }))
                  }
                />
                <InputField
                  label="Numero maximo"
                  value={numbers.max}
                  placeholder="Ex: 100"
                  onChange={(value) =>
                    setNumbers((current) => ({
                      ...current,
                      max: current.allowDecimals ? sanitizeDecimalInput(value) : sanitizeIntegerInput(value),
                    }))
                  }
                />
                <InputField
                  label="Quantidade"
                  value={numbers.quantity}
                  placeholder="Ex: 1"
                  onChange={(value) =>
                    setNumbers((current) => ({ ...current, quantity: sanitizeIntegerInput(value) }))
                  }
                />
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-800 sm:col-span-3">
                  <input
                    type="checkbox"
                    checked={numbers.allowDecimals}
                    onChange={(event) =>
                      setNumbers((current) => ({
                        ...current,
                        allowDecimals: event.target.checked,
                        min: event.target.checked ? sanitizeDecimalInput(current.min) : sanitizeIntegerInput(current.min),
                        max: event.target.checked ? sanitizeDecimalInput(current.max) : sanitizeIntegerInput(current.max),
                      }))
                    }
                    className="h-4 w-4 rounded border-[var(--border)]"
                  />
                  Permitir numeros decimais
                </label>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_160px]">
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-slate-800">Lista de nomes</p>
                    <div className="grid gap-3">
                      {names.map((item, index) => (
                        <div
                          key={item.id}
                          className="grid grid-cols-[minmax(0,1fr)_44px] gap-2 rounded-xl border border-[var(--border)] bg-white p-2"
                        >
                          <input
                            value={item.value}
                            onChange={(event) => updateName(item.id, event.target.value)}
                            placeholder={`Nome ${index + 1}`}
                            className="ui-input min-w-0 rounded-lg border border-[var(--border)] bg-transparent px-3 py-2.5 text-base outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => removeName(item.id)}
                            aria-label={`Remover nome ${index + 1}`}
                            className="ui-button-secondary inline-flex h-full items-center justify-center rounded-lg border border-[var(--border)] text-sm font-semibold transition"
                          >
                            x
                          </button>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={addName}
                      className="ui-button-secondary inline-flex min-h-10 items-center justify-center rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-semibold transition"
                    >
                      Adicionar nome
                    </button>
                  </div>

                  <InputField
                    label="Quantidade"
                    value={nameQuantity}
                    placeholder="Ex: 1"
                    onChange={(value) => setNameQuantity(sanitizeIntegerInput(value))}
                  />
                </div>
              </div>
            )}

            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={runDraw}
                className="ui-button-primary inline-flex min-h-12 items-center justify-center rounded-xl px-5 py-3 text-base font-semibold transition duration-150 active:translate-y-px"
              >
                Sortear
              </button>
            </div>

            {errorMessage ? (
              <div className="mt-4 rounded-xl border border-orange-200 bg-[var(--danger-soft)] px-4 py-3 text-sm text-orange-950">
                {errorMessage}
              </div>
            ) : null}
          </div>

          <div className="rounded-xl border border-[#bfdbfe] bg-[var(--accent-soft)] p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-dark)]">
              {resultTitle}
            </p>
            <ResultValue
              value={
                results.length > 0
                  ? results.join(", ")
                  : mode === "names"
                    ? "-"
                    : "O resultado do sorteio vai aparecer aqui"
              }
            />
            <p className="mt-2 text-sm text-slate-600">
              {mode === "numbers"
                ? "Sorteio sem repeticao quando a quantidade for maior que 1."
                : "Os nomes sao sorteados sem repeticao conforme a quantidade informada."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ModeButton({
  isActive,
  onClick,
  label,
}: {
  isActive: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex min-h-10 items-center justify-center rounded-lg border px-4 py-2 text-sm font-semibold transition ${
        isActive
          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-dark)]"
          : "ui-button-secondary border-[var(--border)]"
      }`}
    >
      {label}
    </button>
  );
}

function InputField({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-2 text-sm font-semibold text-slate-800">
      {label}
      <span className="input-shell px-1.5 py-1.5 transition">
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          inputMode="numeric"
          className="ui-input w-full rounded-lg border-0 bg-transparent px-3 py-3 text-base outline-none"
        />
      </span>
    </label>
  );
}
