"use client";

import { useMemo, useState } from "react";

type CssUnit =
  | "px"
  | "rem"
  | "em"
  | "%"
  | "vw"
  | "vh"
  | "vmin"
  | "vmax"
  | "pt"
  | "pc"
  | "in"
  | "cm"
  | "mm"
  | "q";

type ActiveSide = "left" | "right";

const units: Array<{ value: CssUnit; label: string }> = [
  { value: "px", label: "px" },
  { value: "rem", label: "rem" },
  { value: "em", label: "em" },
  { value: "%", label: "%" },
  { value: "vw", label: "vw" },
  { value: "vh", label: "vh" },
  { value: "vmin", label: "vmin" },
  { value: "vmax", label: "vmax" },
  { value: "pt", label: "pt" },
  { value: "pc", label: "pc" },
  { value: "in", label: "in" },
  { value: "cm", label: "cm" },
  { value: "mm", label: "mm" },
  { value: "q", label: "q" },
];

type FormState = {
  leftValue: string;
  leftUnit: CssUnit;
  rightValue: string;
  rightUnit: CssUnit;
  rootFontSize: string;
  contextFontSize: string;
  viewportWidth: string;
  viewportHeight: string;
  activeSide: ActiveSide;
};

const initialState: FormState = {
  leftValue: "16",
  leftUnit: "px",
  rightValue: "1",
  rightUnit: "rem",
  rootFontSize: "16",
  contextFontSize: "16",
  viewportWidth: "1440",
  viewportHeight: "900",
  activeSide: "left",
};

function parseDecimal(value: string) {
  const normalized = value.replace(",", ".").trim();
  const parsed = Number(normalized);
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

function formatConvertedValue(value: number) {
  const rounded = Number(value.toFixed(6));

  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 6,
  }).format(rounded);
}

function toPx(value: number, unit: CssUnit, context: Pick<FormState, "rootFontSize" | "contextFontSize" | "viewportWidth" | "viewportHeight">) {
  const root = Math.max(parseDecimal(context.rootFontSize), 0) || 16;
  const current = Math.max(parseDecimal(context.contextFontSize), 0) || root;
  const viewportWidth = Math.max(parseDecimal(context.viewportWidth), 0) || 1440;
  const viewportHeight = Math.max(parseDecimal(context.viewportHeight), 0) || 900;
  const viewportMin = Math.min(viewportWidth, viewportHeight);
  const viewportMax = Math.max(viewportWidth, viewportHeight);

  switch (unit) {
    case "px":
      return value;
    case "rem":
      return value * root;
    case "em":
      return value * current;
    case "%":
      return (value / 100) * current;
    case "vw":
      return (value / 100) * viewportWidth;
    case "vh":
      return (value / 100) * viewportHeight;
    case "vmin":
      return (value / 100) * viewportMin;
    case "vmax":
      return (value / 100) * viewportMax;
    case "pt":
      return value * (96 / 72);
    case "pc":
      return value * 16;
    case "in":
      return value * 96;
    case "cm":
      return value * (96 / 2.54);
    case "mm":
      return value * (96 / 25.4);
    case "q":
      return value * (96 / 101.6);
    default:
      return value;
  }
}

function fromPx(value: number, unit: CssUnit, context: Pick<FormState, "rootFontSize" | "contextFontSize" | "viewportWidth" | "viewportHeight">) {
  const root = Math.max(parseDecimal(context.rootFontSize), 0) || 16;
  const current = Math.max(parseDecimal(context.contextFontSize), 0) || root;
  const viewportWidth = Math.max(parseDecimal(context.viewportWidth), 0) || 1440;
  const viewportHeight = Math.max(parseDecimal(context.viewportHeight), 0) || 900;
  const viewportMin = Math.min(viewportWidth, viewportHeight);
  const viewportMax = Math.max(viewportWidth, viewportHeight);

  switch (unit) {
    case "px":
      return value;
    case "rem":
      return value / root;
    case "em":
      return value / current;
    case "%":
      return (value / current) * 100;
    case "vw":
      return (value / viewportWidth) * 100;
    case "vh":
      return (value / viewportHeight) * 100;
    case "vmin":
      return (value / viewportMin) * 100;
    case "vmax":
      return (value / viewportMax) * 100;
    case "pt":
      return value / (96 / 72);
    case "pc":
      return value / 16;
    case "in":
      return value / 96;
    case "cm":
      return value / (96 / 2.54);
    case "mm":
      return value / (96 / 25.4);
    case "q":
      return value / (96 / 101.6);
    default:
      return value;
  }
}

function convertValue(
  rawValue: string,
  fromUnit: CssUnit,
  toUnit: CssUnit,
  context: Pick<FormState, "rootFontSize" | "contextFontSize" | "viewportWidth" | "viewportHeight">,
) {
  if (!rawValue.trim()) {
    return "";
  }

  const numericValue = parseDecimal(rawValue);

  if (!Number.isFinite(numericValue)) {
    return "";
  }

  const pxValue = toPx(numericValue, fromUnit, context);
  const convertedValue = fromPx(pxValue, toUnit, context);

  if (!Number.isFinite(convertedValue)) {
    return "";
  }

  return formatConvertedValue(convertedValue);
}

function validateState(form: FormState) {
  const activeValue = form.activeSide === "left" ? form.leftValue : form.rightValue;

  if (!activeValue.trim()) {
    return "";
  }

  if (!Number.isFinite(parseDecimal(activeValue))) {
    return "Informe um valor numerico valido para converter.";
  }

  return "";
}

export function CssUnitConverterTool() {
  const [form, setForm] = useState<FormState>(initialState);

  const context = useMemo(
    () => ({
      rootFontSize: form.rootFontSize,
      contextFontSize: form.contextFontSize,
      viewportWidth: form.viewportWidth,
      viewportHeight: form.viewportHeight,
    }),
    [form.rootFontSize, form.contextFontSize, form.viewportWidth, form.viewportHeight],
  );

  const errorMessage = validateState(form);
  const helperText = !errorMessage
    ? `${form.leftValue || "0"} ${form.leftUnit} equivale a ${form.rightValue || "0"} ${form.rightUnit} nas referencias atuais.`
    : "";

  const updateLeftValue = (value: string) => {
    const nextLeftValue = sanitizeDecimalInput(value);

    setForm((current) => ({
      ...current,
      leftValue: nextLeftValue,
      rightValue: convertValue(nextLeftValue, current.leftUnit, current.rightUnit, current),
      activeSide: "left",
    }));
  };

  const updateRightValue = (value: string) => {
    const nextRightValue = sanitizeDecimalInput(value);

    setForm((current) => ({
      ...current,
      rightValue: nextRightValue,
      leftValue: convertValue(nextRightValue, current.rightUnit, current.leftUnit, current),
      activeSide: "right",
    }));
  };

  const updateUnit =
    (side: ActiveSide, field: "leftUnit" | "rightUnit") =>
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      const nextUnit = event.target.value as CssUnit;

      setForm((current) => {
        if (side === "left") {
          const leftValue =
            current.activeSide === "left"
              ? current.leftValue
              : convertValue(current.rightValue, current.rightUnit, nextUnit, current);
          const rightValue = convertValue(leftValue, nextUnit, current.rightUnit, current);

          return {
            ...current,
            leftUnit: nextUnit,
            leftValue,
            rightValue,
            activeSide: "left",
          };
        }

        const rightValue =
          current.activeSide === "right"
            ? current.rightValue
            : convertValue(current.leftValue, current.leftUnit, nextUnit, current);
        const leftValue = convertValue(rightValue, nextUnit, current.leftUnit, current);

        return {
          ...current,
          rightUnit: nextUnit,
          rightValue,
          leftValue,
          activeSide: "right",
        };
      });
    };

  const updateContext =
    (field: "rootFontSize" | "contextFontSize" | "viewportWidth" | "viewportHeight") =>
    (value: string) => {
      const sanitized = sanitizeDecimalInput(value);

      setForm((current) => {
        const next = {
          ...current,
          [field]: sanitized,
        };

        if (current.activeSide === "left") {
          return {
            ...next,
            rightValue: convertValue(next.leftValue, next.leftUnit, next.rightUnit, next),
          };
        }

        return {
          ...next,
          leftValue: convertValue(next.rightValue, next.rightUnit, next.leftUnit, next),
        };
      });
    };

  const handleSwap = () => {
    setForm((current) => ({
      ...current,
      leftValue: current.rightValue,
      leftUnit: current.rightUnit,
      rightValue: current.leftValue,
      rightUnit: current.leftUnit,
      activeSide: current.activeSide === "left" ? "right" : "left",
    }));
  };

  return (
    <section className="space-y-4">
      <div className="glass-card p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Conversor de unidades CSS
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Converta medidas CSS em tempo real entre unidades relativas e absolutas usando
            a mesma referencia de fonte e viewport do seu contexto.
          </p>
        </div>

        <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] lg:items-end">
            <ConverterField
              label="Valor original"
              value={form.leftValue}
              unit={form.leftUnit}
              onValueChange={updateLeftValue}
              onUnitChange={updateUnit("left", "leftUnit")}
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
              unit={form.rightUnit}
              onValueChange={updateRightValue}
              onUnitChange={updateUnit("right", "rightUnit")}
            />
          </div>

          {errorMessage ? (
            <div className="mt-4 rounded-xl border border-orange-200 bg-[var(--danger-soft)] px-4 py-3 text-sm text-orange-950">
              {errorMessage}
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-600">
              {helperText}
            </p>
          )}

          <div className="css-settings-card mt-5 rounded-xl border border-[var(--border)] p-3 sm:p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
              Configuracoes de contexto
            </p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Ajuste apenas quando a conversao depender de fonte ou viewport.
            </p>

            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <CompactInputField
                label="Raiz (px)"
                value={form.rootFontSize}
                placeholder="16"
                onChange={updateContext("rootFontSize")}
              />
              <CompactInputField
                label="Contexto (px)"
                value={form.contextFontSize}
                placeholder="16"
                onChange={updateContext("contextFontSize")}
              />
              <CompactInputField
                label="Viewport W"
                value={form.viewportWidth}
                placeholder="1440"
                onChange={updateContext("viewportWidth")}
              />
              <CompactInputField
                label="Viewport H"
                value={form.viewportHeight}
                placeholder="900"
                onChange={updateContext("viewportHeight")}
              />
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <MiniMetric label="Raiz atual" value={`${form.rootFontSize || "16"} px`} />
            <MiniMetric label="Contexto atual" value={`${form.contextFontSize || "16"} px`} />
            <MiniMetric
              label="Viewport atual"
              value={`${form.viewportWidth || "1440"} x ${form.viewportHeight || "900"} px`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ConverterField({
  label,
  value,
  unit,
  onValueChange,
  onUnitChange,
}: {
  label: string;
  value: string;
  unit: CssUnit;
  onValueChange: (value: string) => void;
  onUnitChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-slate-800">{label}</p>
      <div className="grid grid-cols-[minmax(0,1fr)_92px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        <input
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          placeholder="0"
          inputMode="decimal"
          className="ui-input min-w-0 border-0 bg-transparent px-4 py-3 text-lg font-semibold outline-none"
        />
        <div className="border-l border-[var(--border)] bg-slate-50/70 px-2 py-2">
          <select
            value={unit}
            onChange={onUnitChange}
            className="ui-input w-full rounded-lg border-0 bg-transparent px-2 py-1.5 text-base font-semibold outline-none"
          >
            {units.map((item) => (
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

function CompactInputField({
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
    <label className="flex flex-col gap-1.5 text-xs font-semibold text-slate-700">
      {label}
      <span className="input-shell px-1 py-1 transition">
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          inputMode="decimal"
          className="ui-input w-full rounded-md border-0 bg-transparent px-2.5 py-2 text-sm outline-none"
        />
      </span>
    </label>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-white px-3 py-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-base font-semibold text-slate-900">{value}</p>
    </div>
  );
}
