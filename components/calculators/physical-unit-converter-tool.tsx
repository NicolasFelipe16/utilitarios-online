"use client";

import { useMemo, useState } from "react";

type CategoryKey =
  | "length"
  | "mass"
  | "time"
  | "speed"
  | "energy"
  | "pressure"
  | "temperature"
  | "force";

type ActiveSide = "left" | "right";

type LinearUnit = {
  value: string;
  label: string;
  factor: number;
};

type TemperatureUnit = {
  value: string;
  label: string;
};

type CategoryConfig =
  | {
      label: string;
      kind: "linear";
      units: LinearUnit[];
      formula: string;
    }
  | {
      label: string;
      kind: "temperature";
      units: TemperatureUnit[];
      formula: string;
    };

const categories: Record<CategoryKey, CategoryConfig> = {
  length: {
    label: "Comprimento",
    kind: "linear",
    formula: "Conversao por fator em metro.",
    units: [
      { value: "mm", label: "Milimetro (mm)", factor: 0.001 },
      { value: "cm", label: "Centimetro (cm)", factor: 0.01 },
      { value: "m", label: "Metro (m)", factor: 1 },
      { value: "km", label: "Quilometro (km)", factor: 1000 },
      { value: "in", label: "Polegada (in)", factor: 0.0254 },
      { value: "ft", label: "Pe (ft)", factor: 0.3048 },
      { value: "yd", label: "Jarda (yd)", factor: 0.9144 },
      { value: "mi", label: "Milha (mi)", factor: 1609.344 },
    ],
  },
  mass: {
    label: "Massa",
    kind: "linear",
    formula: "Conversao por fator em quilograma.",
    units: [
      { value: "mg", label: "Miligramas (mg)", factor: 0.000001 },
      { value: "g", label: "Gramas (g)", factor: 0.001 },
      { value: "kg", label: "Quilogramas (kg)", factor: 1 },
      { value: "t", label: "Toneladas (t)", factor: 1000 },
      { value: "oz", label: "Onca (oz)", factor: 0.028349523125 },
      { value: "lb", label: "Libra (lb)", factor: 0.45359237 },
    ],
  },
  time: {
    label: "Tempo",
    kind: "linear",
    formula: "Conversao por fator em segundo.",
    units: [
      { value: "ms", label: "Milissegundo (ms)", factor: 0.001 },
      { value: "s", label: "Segundo (s)", factor: 1 },
      { value: "min", label: "Minuto (min)", factor: 60 },
      { value: "h", label: "Hora (h)", factor: 3600 },
      { value: "day", label: "Dia", factor: 86400 },
    ],
  },
  speed: {
    label: "Velocidade",
    kind: "linear",
    formula: "Conversao por fator em metro por segundo.",
    units: [
      { value: "mps", label: "Metro por segundo (m/s)", factor: 1 },
      { value: "kmh", label: "Quilometro por hora (km/h)", factor: 0.2777777778 },
      { value: "mph", label: "Milha por hora (mph)", factor: 0.44704 },
      { value: "knot", label: "No (kn)", factor: 0.5144444444 },
    ],
  },
  energy: {
    label: "Energia",
    kind: "linear",
    formula: "Conversao por fator em joule.",
    units: [
      { value: "j", label: "Joule (J)", factor: 1 },
      { value: "kj", label: "Quilojoule (kJ)", factor: 1000 },
      { value: "cal", label: "Caloria (cal)", factor: 4.184 },
      { value: "kcal", label: "Quilocaloria (kcal)", factor: 4184 },
      { value: "wh", label: "Watt-hora (Wh)", factor: 3600 },
      { value: "kwh", label: "Quilowatt-hora (kWh)", factor: 3600000 },
      { value: "ev", label: "Eletron-volt (eV)", factor: 1.602176634e-19 },
    ],
  },
  pressure: {
    label: "Pressao",
    kind: "linear",
    formula: "Conversao por fator em pascal.",
    units: [
      { value: "pa", label: "Pascal (Pa)", factor: 1 },
      { value: "kpa", label: "Quilopascal (kPa)", factor: 1000 },
      { value: "bar", label: "Bar", factor: 100000 },
      { value: "atm", label: "Atmosfera (atm)", factor: 101325 },
      { value: "psi", label: "PSI", factor: 6894.757293168 },
      { value: "mmhg", label: "mmHg", factor: 133.322387415 },
    ],
  },
  temperature: {
    label: "Temperatura",
    kind: "temperature",
    formula: "Conversao por formulas entre Celsius, Fahrenheit e Kelvin.",
    units: [
      { value: "c", label: "Celsius (°C)" },
      { value: "f", label: "Fahrenheit (°F)" },
      { value: "k", label: "Kelvin (K)" },
    ],
  },
  force: {
    label: "Forca",
    kind: "linear",
    formula: "Conversao por fator em newton.",
    units: [
      { value: "n", label: "Newton (N)", factor: 1 },
      { value: "kn", label: "Quilonewton (kN)", factor: 1000 },
      { value: "dyn", label: "Dina (dyn)", factor: 0.00001 },
      { value: "kgf", label: "Quilograma-forca (kgf)", factor: 9.80665 },
      { value: "lbf", label: "Libra-forca (lbf)", factor: 4.4482216152605 },
    ],
  },
};

type FormState = {
  category: CategoryKey;
  leftValue: string;
  leftUnit: string;
  rightValue: string;
  rightUnit: string;
  activeSide: ActiveSide;
};

const initialState: FormState = {
  category: "length",
  leftValue: "1",
  leftUnit: "m",
  rightValue: "100",
  rightUnit: "cm",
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

function toKelvin(value: number, unit: string) {
  switch (unit) {
    case "c":
      return value + 273.15;
    case "f":
      return ((value - 32) * 5) / 9 + 273.15;
    case "k":
      return value;
    default:
      return value;
  }
}

function fromKelvin(value: number, unit: string) {
  switch (unit) {
    case "c":
      return value - 273.15;
    case "f":
      return ((value - 273.15) * 9) / 5 + 32;
    case "k":
      return value;
    default:
      return value;
  }
}

function convertPhysicalValue(
  rawValue: string,
  fromUnit: string,
  toUnit: string,
  category: CategoryConfig,
) {
  if (!rawValue.trim()) {
    return "";
  }

  const numericValue = parseDecimal(rawValue);

  if (!Number.isFinite(numericValue)) {
    return "";
  }

  if (category.kind === "temperature") {
    return formatConvertedValue(fromKelvin(toKelvin(numericValue, fromUnit), toUnit));
  }

  const from = category.units.find((unit) => unit.value === fromUnit);
  const to = category.units.find((unit) => unit.value === toUnit);

  if (!from || !to) {
    return "";
  }

  const baseValue = numericValue * from.factor;
  return formatConvertedValue(baseValue / to.factor);
}

export function PhysicalUnitConverterTool() {
  const [form, setForm] = useState<FormState>(initialState);
  const category = categories[form.category];
  const errorMessage =
    (form.activeSide === "left" ? form.leftValue : form.rightValue).trim() &&
    !Number.isFinite(parseDecimal(form.activeSide === "left" ? form.leftValue : form.rightValue))
      ? "Informe um valor numerico valido para converter."
      : "";

  const helperText = useMemo(() => {
    if (errorMessage || !form.leftValue || !form.rightValue) {
      return "Selecione a categoria, escolha as unidades e digite um valor para converter imediatamente.";
    }

    const fromUnit = category.units.find((unit) => unit.value === form.leftUnit);
    const toUnit = category.units.find((unit) => unit.value === form.rightUnit);

    return `${form.leftValue} ${fromUnit?.label ?? form.leftUnit} equivale a ${form.rightValue} ${toUnit?.label ?? form.rightUnit}. ${category.formula}`;
  }, [category, errorMessage, form.leftUnit, form.leftValue, form.rightUnit, form.rightValue]);

  const updateLeftValue = (value: string) => {
    const nextLeftValue = sanitizeDecimalInput(value);

    setForm((current) => ({
      ...current,
      leftValue: nextLeftValue,
      rightValue: convertPhysicalValue(
        nextLeftValue,
        current.leftUnit,
        current.rightUnit,
        categories[current.category],
      ),
      activeSide: "left",
    }));
  };

  const updateRightValue = (value: string) => {
    const nextRightValue = sanitizeDecimalInput(value);

    setForm((current) => ({
      ...current,
      rightValue: nextRightValue,
      leftValue: convertPhysicalValue(
        nextRightValue,
        current.rightUnit,
        current.leftUnit,
        categories[current.category],
      ),
      activeSide: "right",
    }));
  };

  const updateCategory = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextCategory = event.target.value as CategoryKey;
    const nextConfig = categories[nextCategory];
    const firstUnit = nextConfig.units[0]?.value ?? "";
    const secondUnit = nextConfig.units[1]?.value ?? firstUnit;

    setForm((current) => {
      const leftValue = current.activeSide === "left" ? current.leftValue : current.rightValue;
      const rightValue = convertPhysicalValue(leftValue, firstUnit, secondUnit, nextConfig);

      return {
        category: nextCategory,
        leftValue,
        leftUnit: firstUnit,
        rightValue,
        rightUnit: secondUnit,
        activeSide: "left",
      };
    });
  };

  const updateUnit =
    (side: ActiveSide) => (event: React.ChangeEvent<HTMLSelectElement>) => {
      const nextUnit = event.target.value;

      setForm((current) => {
        const currentCategory = categories[current.category];

        if (side === "left") {
          const leftValue = current.activeSide === "left" ? current.leftValue : current.rightValue;

          return {
            ...current,
            leftUnit: nextUnit,
            leftValue,
            rightValue: convertPhysicalValue(leftValue, nextUnit, current.rightUnit, currentCategory),
            activeSide: "left",
          };
        }

        const rightValue = current.activeSide === "right" ? current.rightValue : current.leftValue;

        return {
          ...current,
          rightUnit: nextUnit,
          rightValue,
          leftValue: convertPhysicalValue(rightValue, nextUnit, current.leftUnit, currentCategory),
          activeSide: "right",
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
            Conversor de unidades fisicas
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Converta em tempo real entre unidades fisicas usadas em ciencia, engenharia e
            estudos tecnicos dentro de uma unica ferramenta.
          </p>
        </div>

        <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-800">Categoria</p>
            <div className="input-shell px-1.5 py-1.5 transition">
              <select
                value={form.category}
                onChange={updateCategory}
                className="ui-input w-full rounded-lg border-0 bg-transparent px-3 py-3 text-base font-semibold outline-none"
              >
                {Object.entries(categories).map(([key, config]) => (
                  <option key={key} value={key}>
                    {config.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 grid gap-3 lg:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] lg:items-end">
            <ConverterField
              label="Valor original"
              value={form.leftValue}
              unit={form.leftUnit}
              units={category.units}
              onValueChange={updateLeftValue}
              onUnitChange={updateUnit("left")}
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
              units={category.units}
              onValueChange={updateRightValue}
              onUnitChange={updateUnit("right")}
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
                {categories[form.category].label}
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
  unit,
  units,
  onValueChange,
  onUnitChange,
}: {
  label: string;
  value: string;
  unit: string;
  units: Array<{ value: string; label: string }>;
  onValueChange: (value: string) => void;
  onUnitChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-slate-800">{label}</p>
      <div className="grid grid-cols-[minmax(0,1fr)_180px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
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
            className="ui-input w-full rounded-lg border-0 bg-transparent px-2 py-1.5 text-sm font-semibold outline-none"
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
