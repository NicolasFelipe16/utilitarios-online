"use client";

import { useMemo, useRef, useState } from "react";
import { FormattedInput, parseFormattedNumber } from "@/components/ui/formatted-input";
import { ResultValue } from "@/components/ui/result-value";

type PeriodUnit = "months" | "years";
type RateUnit = "monthly" | "yearly";

type FormState = {
  initialValue: string;
  monthlyContribution: string;
  yieldRate: string;
  rateUnit: RateUnit;
  periodValue: string;
  periodUnit: PeriodUnit;
};

const initialState: FormState = {
  initialValue: "10000",
  monthlyContribution: "500",
  yieldRate: "12",
  rateUnit: "yearly",
  periodValue: "5",
  periodUnit: "years",
};

type CalculationResult = {
  finalAmount: number;
  totalInvested: number;
  totalProfit: number;
  totalMonths: number;
};

function toCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function getMonthlyRate(rate: number, rateUnit: RateUnit) {
  if (rateUnit === "monthly") {
    return rate / 100;
  }

  return (1 + rate / 100) ** (1 / 12) - 1;
}

function calculateInvestment({
  initialValue,
  monthlyContribution,
  yieldRate,
  rateUnit,
  periodValue,
  periodUnit,
}: FormState): CalculationResult {
  const principal = Math.max(parseFormattedNumber(initialValue), 0);
  const contribution = Math.max(parseFormattedNumber(monthlyContribution), 0);
  const rate = Math.max(parseFormattedNumber(yieldRate), 0);
  const rawPeriod = Math.max(Math.floor(parseFormattedNumber(periodValue)), 0);
  const totalMonths = Math.max(periodUnit === "years" ? rawPeriod * 12 : rawPeriod, 1);
  const monthlyRate = getMonthlyRate(rate, rateUnit);

  let finalAmount = principal;

  for (let month = 0; month < totalMonths; month += 1) {
    finalAmount = finalAmount * (1 + monthlyRate) + contribution;
  }

  const totalInvested = principal + contribution * totalMonths;
  const totalProfit = finalAmount - totalInvested;

  return {
    finalAmount,
    totalInvested,
    totalProfit,
    totalMonths,
  };
}

export function InvestmentSimulatorCalculator() {
  const [form, setForm] = useState<FormState>(initialState);
  const result = useMemo(() => calculateInvestment(form), [form]);
  const summaryRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (field: keyof FormState) => (value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSelectChange =
    (field: keyof FormState) => (event: React.ChangeEvent<HTMLSelectElement>) => {
      setForm((current) => ({
        ...current,
        [field]: event.target.value,
      }));
    };

  const comparisonText =
    result.totalProfit > 0
      ? `Seu rendimento total estimado e de ${toCurrency(result.totalProfit)} ao fim do periodo.`
      : "Sem rendimento acumulado no periodo informado.";

  const scrollToResult = () => {
    summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="space-y-4">
      <div className="glass-card p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Simulador de investimento
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Projete o crescimento do seu investimento com aporte mensal, taxa e prazo.
          </p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
            <h2 className="text-base font-semibold text-slate-900">Dados da simulacao</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <FormattedInput
                label="Valor inicial"
                placeholder="R$ 0,00"
                value={form.initialValue}
                onChange={handleInputChange("initialValue")}
                inputMode="numeric"
                kind="currency"
              />
              <FormattedInput
                label="Aporte mensal"
                placeholder="R$ 0,00"
                value={form.monthlyContribution}
                onChange={handleInputChange("monthlyContribution")}
                inputMode="numeric"
                kind="currency"
              />
              <FormattedInput
                label="Taxa de rendimento"
                placeholder="Ex: 12"
                value={form.yieldRate}
                onChange={handleInputChange("yieldRate")}
                inputMode="decimal"
                kind="decimal"
              />
              <SelectField
                label="Taxa por"
                value={form.rateUnit}
                onChange={handleSelectChange("rateUnit")}
                options={[
                  { value: "monthly", label: "Mes" },
                  { value: "yearly", label: "Ano" },
                ]}
              />
              <FormattedInput
                label="Periodo"
                placeholder="Ex: 5"
                value={form.periodValue}
                onChange={handleInputChange("periodValue")}
                inputMode="numeric"
                kind="integer"
              />
              <SelectField
                label="Periodo em"
                value={form.periodUnit}
                onChange={handleSelectChange("periodUnit")}
                options={[
                  { value: "months", label: "Meses" },
                  { value: "years", label: "Anos" },
                ]}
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
              Valor final
            </p>
            <ResultValue value={toCurrency(result.finalAmount)} />
            <p className="mt-2 text-sm text-slate-600">
              Resultado estimado ao final de {result.totalMonths} meses.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <MiniMetric label="Aporte mensal" value={toCurrency(parseFormattedNumber(form.monthlyContribution))} />
              <MiniMetric label="Prazo" value={`${result.totalMonths} meses`} />
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-slate-900">Resumo da simulacao</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <MetricCard label="Valor final acumulado" value={toCurrency(result.finalAmount)} />
          <MetricCard label="Total investido" value={toCurrency(result.totalInvested)} />
          <MetricCard label="Rendimento total" value={toCurrency(result.totalProfit)} tone="success" />
        </div>
        <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
          {comparisonText}
        </div>
      </div>
    </section>
  );
}

function SelectField<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  options: Array<{ value: T; label: string }>;
}) {
  return (
    <label className="flex flex-col gap-2 text-sm font-semibold text-slate-800">
      {label}
      <span className="input-shell px-1.5 py-1.5 transition">
        <select
          value={value}
          onChange={onChange}
          className="ui-input w-full rounded-lg border-0 bg-transparent px-3 py-3 text-base outline-none"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </span>
    </label>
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
