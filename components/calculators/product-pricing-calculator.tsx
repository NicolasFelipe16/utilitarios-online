"use client";

import { useMemo, useRef, useState } from "react";
import { FormattedInput, parseFormattedNumber } from "@/components/ui/formatted-input";
import { ResultValue } from "@/components/ui/result-value";

type FormState = {
  productCost: string;
  taxRate: string;
  additionalFees: string;
  desiredMargin: string;
};

const initialState: FormState = {
  productCost: "50",
  taxRate: "10",
  additionalFees: "5",
  desiredMargin: "30",
};

type CalculationResult = {
  totalCost: number;
  finalPrice: number;
  absoluteProfit: number;
  realMargin: number;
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

function calculateProductPricing({
  productCost,
  taxRate,
  additionalFees,
  desiredMargin,
}: FormState): CalculationResult {
  const baseCost = Math.max(parseFormattedNumber(productCost), 0);
  const taxes = Math.max(parseFormattedNumber(taxRate), 0) / 100;
  const extraFees = Math.max(parseFormattedNumber(additionalFees), 0);
  const margin = Math.max(parseFormattedNumber(desiredMargin), 0) / 100;

  const totalCost = baseCost + baseCost * taxes + extraFees;
  const finalPrice = totalCost * (1 + margin);
  const absoluteProfit = finalPrice - totalCost;
  const realMargin = finalPrice === 0 ? 0 : (absoluteProfit / finalPrice) * 100;

  return {
    totalCost,
    finalPrice,
    absoluteProfit,
    realMargin,
  };
}

export function ProductPricingCalculator() {
  const [form, setForm] = useState<FormState>(initialState);
  const result = useMemo(() => calculateProductPricing(form), [form]);
  const summaryRef = useRef<HTMLDivElement>(null);

  const handleChange = (field: keyof FormState) => (value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const comparisonText =
    result.realMargin > 0
      ? `Com esse preco, sua margem real estimada e de ${toPercent(result.realMargin)}%.`
      : "Informe os dados para calcular o preco ideal do produto.";

  const scrollToResult = () => {
    summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="space-y-4">
      <div className="glass-card p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Calculadora de preco de produto
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Calcule o preco de venda ideal com base em custo, impostos, taxas e margem desejada.
          </p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
            <h2 className="text-base font-semibold text-slate-900">Dados do calculo</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <FormattedInput
                label="Custo do produto"
                placeholder="R$ 0,00"
                value={form.productCost}
                onChange={handleChange("productCost")}
                inputMode="numeric"
                kind="currency"
              />
              <FormattedInput
                label="Taxa de imposto (%)"
                placeholder="Ex: 10"
                value={form.taxRate}
                onChange={handleChange("taxRate")}
                inputMode="decimal"
                kind="decimal"
              />
              <FormattedInput
                label="Taxas adicionais"
                placeholder="R$ 0,00"
                value={form.additionalFees}
                onChange={handleChange("additionalFees")}
                inputMode="numeric"
                kind="currency"
              />
              <FormattedInput
                label="Margem de lucro desejada (%)"
                placeholder="Ex: 30"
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
              Preco final de venda
            </p>
            <ResultValue value={toCurrency(result.finalPrice)} />
            <p className="mt-2 text-sm text-slate-600">
              Valor sugerido com custo total e margem aplicada.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <MiniMetric label="Custo base" value={toCurrency(parseFormattedNumber(form.productCost))} />
              <MiniMetric label="Margem" value={`${toPercent(parseFormattedNumber(form.desiredMargin))}%`} />
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-slate-900">Resumo do calculo</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <MetricCard label="Preco final de venda" value={toCurrency(result.finalPrice)} />
          <MetricCard label="Lucro por unidade" value={toCurrency(result.absoluteProfit)} tone="success" />
          <MetricCard label="Custo total com taxas" value={toCurrency(result.totalCost)} />
          <MetricCard label="Margem real aplicada" value={`${toPercent(result.realMargin)}%`} />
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
