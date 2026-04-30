"use client";

import { useMemo, useRef, useState } from "react";
import { FormattedInput, parseFormattedNumber } from "@/components/ui/formatted-input";
import { ResultValue } from "@/components/ui/result-value";

type FormState = {
  hourlyRate: string;
  estimatedHours: string;
  additionalCosts: string;
  desiredMargin: string;
};

const initialState: FormState = {
  hourlyRate: "80",
  estimatedHours: "10",
  additionalCosts: "150",
  desiredMargin: "25",
};

type CalculationResult = {
  totalCost: number;
  finalPrice: number;
  totalProfit: number;
  appliedMargin: number;
};

function toCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function toPercent(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function toNumber(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

function calculateServicePricing({
  hourlyRate,
  estimatedHours,
  additionalCosts,
  desiredMargin,
}: FormState): CalculationResult {
  const rate = Math.max(parseFormattedNumber(hourlyRate), 0);
  const hours = Math.max(parseFormattedNumber(estimatedHours), 0);
  const extraCosts = Math.max(parseFormattedNumber(additionalCosts), 0);
  const margin = Math.max(parseFormattedNumber(desiredMargin), 0) / 100;

  const totalCost = rate * hours + extraCosts;
  const finalPrice = totalCost * (1 + margin);
  const totalProfit = finalPrice - totalCost;
  const appliedMargin = finalPrice === 0 ? 0 : (totalProfit / finalPrice) * 100;

  return {
    totalCost,
    finalPrice,
    totalProfit,
    appliedMargin,
  };
}

export function ServicePricingCalculator() {
  const [form, setForm] = useState<FormState>(initialState);
  const result = useMemo(() => calculateServicePricing(form), [form]);
  const summaryRef = useRef<HTMLDivElement>(null);

  const handleChange = (field: keyof FormState) => (value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const comparisonText =
    result.appliedMargin > 0
      ? `Com esse preco, sua margem aplicada estimada e de ${toPercent(result.appliedMargin)}%.`
      : "Informe os dados para calcular o preco recomendado do servico.";

  const scrollToResult = () => {
    summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="space-y-4">
      <div className="glass-card p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Calculadora de preco de servico
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Descubra quanto cobrar por um servico com base em tempo, custos extras e margem desejada.
          </p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
            <h2 className="text-base font-semibold text-slate-900">Dados do calculo</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <FormattedInput
                label="Valor da hora de trabalho"
                placeholder="R$ 0,00"
                value={form.hourlyRate}
                onChange={handleChange("hourlyRate")}
                inputMode="numeric"
                kind="currency"
              />
              <FormattedInput
                label="Horas estimadas"
                placeholder="Ex: 10"
                value={form.estimatedHours}
                onChange={handleChange("estimatedHours")}
                inputMode="decimal"
                kind="decimal"
              />
              <FormattedInput
                label="Custos adicionais"
                placeholder="R$ 0,00"
                value={form.additionalCosts}
                onChange={handleChange("additionalCosts")}
                inputMode="numeric"
                kind="currency"
              />
              <FormattedInput
                label="Margem de lucro desejada (%)"
                placeholder="Ex: 25"
                value={form.desiredMargin}
                onChange={handleChange("desiredMargin")}
                inputMode="decimal"
                kind="decimal"
              />
            </div>

            <button
              type="button"
              onClick={scrollToResult}
              className="ui-button-primary mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-xl px-5 py-3 text-base font-semibold transition duration-150 active:translate-y-px"
            >
              Calcular
            </button>
          </div>

          <div
            ref={summaryRef}
            className="rounded-xl border border-[#bfdbfe] bg-[var(--accent-soft)] p-4 sm:p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-dark)]">
              Preco final do servico
            </p>
            <ResultValue value={toCurrency(result.finalPrice)} />
            <p className="mt-2 text-sm text-slate-600">
              Valor recomendado com custo total e margem aplicada.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <MiniMetric label="Horas" value={`${toNumber(parseFormattedNumber(form.estimatedHours))} h`} />
              <MiniMetric label="Valor hora" value={toCurrency(parseFormattedNumber(form.hourlyRate))} />
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-slate-900">Resumo do calculo</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <MetricCard label="Preco final do servico" value={toCurrency(result.finalPrice)} />
          <MetricCard label="Lucro total" value={toCurrency(result.totalProfit)} tone="success" />
          <MetricCard label="Custo total do servico" value={toCurrency(result.totalCost)} />
          <MetricCard label="Margem aplicada" value={`${toPercent(result.appliedMargin)}%`} />
        </div>
        <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
          {comparisonText}
        </div>
      </div>
    </section>
  );
}

function MetricCard({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "success";
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        tone === "success"
          ? "border-emerald-200 bg-emerald-50/90"
          : "border-[var(--border)] bg-white"
      }`}
    >
      <p className="text-sm text-[var(--muted)]">{label}</p>
      <ResultValue value={value} tone="secondary" />
    </div>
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
