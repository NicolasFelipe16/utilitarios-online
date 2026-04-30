"use client";

import { useMemo, useRef, useState } from "react";
import { FormattedInput, parseFormattedNumber } from "@/components/ui/formatted-input";
import { ResultValue } from "@/components/ui/result-value";

type FormState = {
  vehicleValue: string;
  downPayment: string;
  monthlyRate: string;
  installments: string;
};

const initialState: FormState = {
  vehicleValue: "80000",
  downPayment: "20000",
  monthlyRate: "1,79",
  installments: "48",
};

type CalculationResult = {
  financedAmount: number;
  monthlyPayment: number;
  totalPaid: number;
  totalInterest: number;
  interestPercentage: number;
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

function calculateFinancing({
  vehicleValue,
  downPayment,
  monthlyRate,
  installments,
}: FormState): CalculationResult {
  const price = Math.max(parseFormattedNumber(vehicleValue), 0);
  const entry = Math.min(Math.max(parseFormattedNumber(downPayment), 0), price);
  const rate = Math.max(parseFormattedNumber(monthlyRate), 0) / 100;
  const months = Math.max(Math.floor(parseFormattedNumber(installments)), 1);
  const financedAmount = Math.max(price - entry, 0);

  if (financedAmount === 0) {
    return {
      financedAmount,
      monthlyPayment: 0,
      totalPaid: entry,
      totalInterest: 0,
      interestPercentage: 0,
    };
  }

  const monthlyPayment =
    rate === 0
      ? financedAmount / months
      : financedAmount * (rate * (1 + rate) ** months) / ((1 + rate) ** months - 1);

  const totalPaid = entry + monthlyPayment * months;
  const totalInterest = totalPaid - price;
  const interestPercentage = price === 0 ? 0 : (totalInterest / price) * 100;

  return {
    financedAmount,
    monthlyPayment,
    totalPaid,
    totalInterest,
    interestPercentage,
  };
}

export function VehicleFinancingCalculator() {
  const [form, setForm] = useState<FormState>(initialState);
  const result = useMemo(() => calculateFinancing(form), [form]);
  const summaryRef = useRef<HTMLDivElement>(null);

  const handleChange = (field: keyof FormState) => (value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const comparisonText =
    result.totalInterest > 0
      ? `Voce paga ${toCurrency(result.totalInterest)} a mais do que o valor original do veiculo.`
      : "Sem juros extras sobre o valor original do veiculo.";

  const scrollToResult = () => {
    summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="space-y-4">
      <div className="glass-card p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Calculadora de financiamento de veiculo
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Simule a parcela e veja rapidamente o custo total do financiamento.
          </p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
            <h2 className="text-base font-semibold text-slate-900">Dados do financiamento</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <FormattedInput
                label="Valor do veiculo"
                placeholder="R$ 0,00"
                value={form.vehicleValue}
                onChange={handleChange("vehicleValue")}
                inputMode="numeric"
                kind="currency"
              />
              <FormattedInput
                label="Entrada"
                placeholder="R$ 0,00"
                value={form.downPayment}
                onChange={handleChange("downPayment")}
                inputMode="numeric"
                kind="currency"
              />
              <FormattedInput
                label="Taxa de juros mensal (%)"
                placeholder="Ex: 1,79"
                value={form.monthlyRate}
                onChange={handleChange("monthlyRate")}
                inputMode="decimal"
                kind="decimal"
              />
              <FormattedInput
                label="Numero de parcelas"
                placeholder="Ex: 48"
                value={form.installments}
                onChange={handleChange("installments")}
                inputMode="numeric"
                kind="integer"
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
              Parcela estimada
            </p>
            <ResultValue value={toCurrency(result.monthlyPayment)} />
            <p className="mt-2 text-sm text-slate-600">Valor mensal calculado pelo sistema Price.</p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <MiniMetric label="Entrada" value={toCurrency(parseFormattedNumber(form.downPayment))} />
              <MiniMetric
                label="Prazo"
                value={`${Math.max(Math.floor(parseFormattedNumber(form.installments)), 1)}x`}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-slate-900">Resumo do financiamento</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <MetricCard label="Valor financiado" value={toCurrency(result.financedAmount)} />
          <MetricCard label="Total pago" value={toCurrency(result.totalPaid)} />
          <MetricCard label="Total de juros" value={toCurrency(result.totalInterest)} tone="danger" />
          <MetricCard
            label="Juros sobre o valor original"
            value={`${toPercent(result.interestPercentage)}%`}
          />
        </div>
        <div className="mt-4 rounded-xl bg-[var(--danger-soft)] px-4 py-3 text-sm text-orange-950">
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
  tone?: "default" | "danger";
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        tone === "danger"
          ? "border-orange-200 bg-orange-50/90"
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
