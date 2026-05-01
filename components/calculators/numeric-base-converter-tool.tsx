"use client";

import { useState } from "react";

type NumericBase = "2" | "8" | "10" | "16";
type ActiveSide = "left" | "right";

const bases: Array<{ value: NumericBase; label: string }> = [
  { value: "2", label: "Binario (2)" },
  { value: "8", label: "Octal (8)" },
  { value: "10", label: "Decimal (10)" },
  { value: "16", label: "Hexadecimal (16)" },
];

type FormState = {
  leftValue: string;
  leftBase: NumericBase;
  rightValue: string;
  rightBase: NumericBase;
  activeSide: ActiveSide;
};

const initialState: FormState = {
  leftValue: "1010",
  leftBase: "2",
  rightValue: "10",
  rightBase: "10",
  activeSide: "left",
};

function sanitizeByBase(value: string, base: NumericBase) {
  const upper = value.toUpperCase().replace(/\s+/g, "");

  switch (base) {
    case "2":
      return upper.replace(/[^01]/g, "");
    case "8":
      return upper.replace(/[^0-7]/g, "");
    case "10":
      return upper.replace(/[^0-9]/g, "").replace(/^0+(?=\d)/, "") || (upper.includes("0") ? "0" : "");
    case "16":
      return upper.replace(/[^0-9A-F]/g, "");
    default:
      return upper;
  }
}

function isValidForBase(value: string, base: NumericBase) {
  if (!value) {
    return false;
  }

  switch (base) {
    case "2":
      return /^[01]+$/.test(value);
    case "8":
      return /^[0-7]+$/.test(value);
    case "10":
      return /^[0-9]+$/.test(value);
    case "16":
      return /^[0-9A-F]+$/.test(value);
    default:
      return false;
  }
}

function parseToBigInt(value: string, base: NumericBase) {
  const radix = BigInt(Number(base));
  let result = BigInt(0);

  for (const char of value) {
    const digit = BigInt(parseInt(char, 16));
    result = result * radix + digit;
  }

  return result;
}

function convertBetweenBases(value: string, fromBase: NumericBase, toBase: NumericBase) {
  if (!value) {
    return "";
  }

  if (!isValidForBase(value, fromBase)) {
    return "";
  }

  try {
    return parseToBigInt(value, fromBase).toString(Number(toBase)).toUpperCase();
  } catch {
    return "";
  }
}

function getBaseName(base: NumericBase) {
  switch (base) {
    case "2":
      return "binario";
    case "8":
      return "octal";
    case "10":
      return "decimal";
    case "16":
      return "hexadecimal";
    default:
      return "";
  }
}

function getErrorMessage(value: string, base: NumericBase) {
  if (!value.trim()) {
    return "";
  }

  if (isValidForBase(value, base)) {
    return "";
  }

  return `Valor invalido para base ${base}. Revise os digitos aceitos em ${getBaseName(base)}.`;
}

export function NumericBaseConverterTool() {
  const [form, setForm] = useState<FormState>(initialState);

  const activeValue = form.activeSide === "left" ? form.leftValue : form.rightValue;
  const activeBase = form.activeSide === "left" ? form.leftBase : form.rightBase;
  const errorMessage = getErrorMessage(activeValue, activeBase);
  const helperText =
    !errorMessage && form.leftValue && form.rightValue
      ? `${form.leftValue} em ${getBaseName(form.leftBase)} equivale a ${form.rightValue} em ${getBaseName(form.rightBase)}.`
      : "Escolha as bases e digite um valor para converter imediatamente.";

  const updateLeftValue = (value: string) => {
    setForm((current) => {
      const nextLeftValue = sanitizeByBase(value, current.leftBase);

      return {
        ...current,
        leftValue: nextLeftValue,
        rightValue: convertBetweenBases(nextLeftValue, current.leftBase, current.rightBase),
        activeSide: "left",
      };
    });
  };

  const updateRightValue = (value: string) => {
    setForm((current) => {
      const nextRightValue = sanitizeByBase(value, current.rightBase);

      return {
        ...current,
        rightValue: nextRightValue,
        leftValue: convertBetweenBases(nextRightValue, current.rightBase, current.leftBase),
        activeSide: "right",
      };
    });
  };

  const updateBase =
    (side: ActiveSide) => (event: React.ChangeEvent<HTMLSelectElement>) => {
      const nextBase = event.target.value as NumericBase;

      setForm((current) => {
        if (side === "left") {
          const nextLeftValue =
            current.activeSide === "left"
              ? sanitizeByBase(current.leftValue, nextBase)
              : convertBetweenBases(current.rightValue, current.rightBase, nextBase);

          return {
            ...current,
            leftBase: nextBase,
            leftValue: nextLeftValue,
            rightValue: convertBetweenBases(nextLeftValue, nextBase, current.rightBase),
            activeSide: "left",
          };
        }

        const nextRightValue =
          current.activeSide === "right"
            ? sanitizeByBase(current.rightValue, nextBase)
            : convertBetweenBases(current.leftValue, current.leftBase, nextBase);

        return {
          ...current,
          rightBase: nextBase,
          rightValue: nextRightValue,
          leftValue: convertBetweenBases(nextRightValue, nextBase, current.leftBase),
          activeSide: "right",
        };
      });
    };

  const handleSwap = () => {
    setForm((current) => ({
      ...current,
      leftValue: current.rightValue,
      leftBase: current.rightBase,
      rightValue: current.leftValue,
      rightBase: current.leftBase,
      activeSide: current.activeSide === "left" ? "right" : "left",
    }));
  };

  return (
    <section className="space-y-4">
      <div className="glass-card p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Conversor de bases numericas
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Converta em tempo real entre binario, octal, decimal e hexadecimal com selecao
            livre de base de origem e destino.
          </p>
        </div>

        <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] lg:items-end">
            <ConverterField
              label="Valor original"
              value={form.leftValue}
              base={form.leftBase}
              onValueChange={updateLeftValue}
              onBaseChange={updateBase("left")}
            />

            <div className="flex items-center justify-center lg:pb-1">
              <button
                type="button"
                onClick={handleSwap}
                aria-label="Inverter conversao"
                className="ui-button-secondary inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] transition"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current">
                  <path
                    d="M7 7h10l-2.5-2.5M17 17H7l2.5 2.5M17 7l-2.5-2.5M7 17l2.5 2.5"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <ConverterField
              label="Valor convertido"
              value={form.rightValue}
              base={form.rightBase}
              onValueChange={updateRightValue}
              onBaseChange={updateBase("right")}
            />
          </div>

          {errorMessage ? (
            <div className="mt-4 rounded-xl border border-orange-200 bg-[var(--danger-soft)] px-4 py-3 text-sm text-orange-950">
              {errorMessage}
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-[#bfdbfe] bg-[var(--accent-soft)] p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-dark)]">
                Resultado
              </p>
              <p className="mt-2 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
                {form.rightValue || "O valor convertido vai aparecer aqui"}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {form.leftBase} para {form.rightBase}
              </p>
              <p className="mt-2 text-sm text-slate-600">{helperText}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ConverterField({
  label,
  value,
  base,
  onValueChange,
  onBaseChange,
}: {
  label: string;
  value: string;
  base: NumericBase;
  onValueChange: (value: string) => void;
  onBaseChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-slate-800">{label}</p>
      <div className="grid grid-cols-[minmax(0,1fr)_158px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        <input
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          placeholder="0"
          className="ui-input min-w-0 border-0 bg-transparent px-4 py-3 text-lg font-semibold uppercase outline-none"
        />
        <div className="border-l border-[var(--border)] bg-slate-50/70 px-2 py-2">
          <select
            value={base}
            onChange={onBaseChange}
            className="ui-input w-full rounded-lg border-0 bg-transparent px-2 py-1.5 text-sm font-semibold outline-none"
          >
            {bases.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
