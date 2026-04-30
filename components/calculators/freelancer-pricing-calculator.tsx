"use client";

import { useMemo, useRef, useState } from "react";
import { FormattedInput, parseFormattedNumber } from "@/components/ui/formatted-input";
import { ResultValue } from "@/components/ui/result-value";

type FormState = {
  desiredIncome: string;
  monthlyHours: string;
  fixedCosts: string;
  safetyMargin: string;
};

const initialState: FormState = {
  desiredIncome: "5000",
  monthlyHours: "120",
  fixedCosts: "1000",
  safetyMargin: "20",
};

type CalculationResult = {
  minimumHourlyRate: number;
  recommendedHourlyRate: number;
  idealMonthlyRevenue: number;
};

function toCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function calculatePricing({
  desiredIncome,
  monthlyHours,
  fixedCosts,
  safetyMargin,
}: FormState): CalculationResult {
  const income = Math.max(parseFormattedNumber(desiredIncome), 0);
  const hours = Math.max(parseFormattedNumber(monthlyHours), 1);
  const costs = Math.max(parseFormattedNumber(fixedCosts), 0);
  const margin = Math.max(parseFormattedNumber(safetyMargin), 0) / 100;

  const idealMonthlyRevenue = income + costs;
  const minimumHourlyRate = idealMonthlyRevenue / hours;
  const recommendedHourlyRate = minimumHourlyRate * (1 + margin);

  return {
    minimumHourlyRate,
    recommendedHourlyRate,
    idealMonthlyRevenue,
  };
}

export function FreelancerPricingCalculator() {
  const [form, setForm] = useState<FormState>(initialState);
  const result = useMemo(() => calculatePricing(form), [form]);
  const summaryRef = useRef<HTMLDivElement>(null);

  const handleChange = (field: keyof FormState) => (value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const comparisonText =
    result.recommendedHourlyRate > 0
      ? `Com margem de seguranca, seu valor recomendado por hora e ${toCurrency(result.recommendedHourlyRate)}.`
      : "Informe seus dados para calcular um valor recomendado por hora.";

  const scrollToResult = () => {
    summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="space-y-4">
      <div className="glass-card p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Calculadora de precificacao para freelancer
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Descubra quanto cobrar por hora com base na sua meta, custos e margem de seguranca.
          </p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
            <h2 className="text-base font-semibold text-slate-900">Dados do calculo</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <FormattedInput
                label="Renda mensal desejada"
                placeholder="R$ 0,00"
                value={form.desiredIncome}
                onChange={handleChange("desiredIncome")}
                inputMode="numeric"
                kind="currency"
              />
              <FormattedInput
                label="Horas trabalhadas por mes"
                placeholder="Ex: 120"
                value={form.monthlyHours}
                onChange={handleChange("monthlyHours")}
                inputMode="numeric"
                kind="integer"
              />
              <FormattedInput
                label="Custos fixos mensais"
                placeholder="R$ 0,00"
                value={form.fixedCosts}
                onChange={handleChange("fixedCosts")}
                inputMode="numeric"
                kind="currency"
              />
              <FormattedInput
                label="Margem de seguranca (%)"
                placeholder="Ex: 20"
                value={form.safetyMargin}
                onChange={handleChange("safetyMargin")}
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
              Valor minimo por hora
            </p>
            <ResultValue value={toCurrency(result.minimumHourlyRate)} />
            <p className="mt-2 text-sm text-slate-600">
              Valor base para cobrir meta de renda e custos mensais.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <MiniMetric label="Horas por mes" value={`${Math.max(parseFormattedNumber(form.monthlyHours), 1)}h`} />
              <MiniMetric label="Custos" value={toCurrency(parseFormattedNumber(form.fixedCosts))} />
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-slate-900">Resumo do calculo</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <MetricCard label="Valor minimo por hora" value={toCurrency(result.minimumHourlyRate)} />
          <MetricCard
            label="Valor recomendado por hora"
            value={toCurrency(result.recommendedHourlyRate)}
            tone="success"
          />
          <MetricCard label="Faturamento mensal ideal" value={toCurrency(result.idealMonthlyRevenue)} />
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
