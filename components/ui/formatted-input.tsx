"use client";

import type { ChangeEvent, HTMLAttributes } from "react";

type InputKind = "currency" | "decimal" | "integer";

type FormattedInputProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  kind: InputKind;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
};

export function FormattedInput({
  label,
  placeholder,
  value,
  onChange,
  kind,
  inputMode,
}: FormattedInputProps) {
  const displayValue = formatForDisplay(value, kind);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(sanitizeInput(event.target.value, kind));
  };

  return (
    <label className="flex flex-col gap-2 text-sm font-semibold text-slate-800">
      {label}
      <span className="input-shell px-1.5 py-1.5 transition">
        <input
          inputMode={inputMode}
          value={displayValue}
          onChange={handleChange}
          className="ui-input w-full rounded-lg border-0 bg-transparent px-3 py-3 text-base outline-none"
          placeholder={placeholder}
        />
      </span>
    </label>
  );
}

export function parseFormattedNumber(value: string) {
  if (!value) {
    return 0;
  }

  const normalized = value
    .replace(/[^\d,.-]/g, "")
    .replace(/\./g, "")
    .replace(",", ".")
    .trim();

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatForDisplay(value: string, kind: InputKind) {
  if (kind === "currency") {
    return ensureCurrencyDisplay(value);
  }

  if (kind === "integer") {
    return sanitizeInteger(value);
  }

  return sanitizeDecimal(value);
}

function sanitizeInput(value: string, kind: InputKind) {
  if (kind === "currency") {
    return maskCurrency(value);
  }

  if (kind === "integer") {
    return sanitizeInteger(value);
  }

  return sanitizeDecimal(value);
}

function ensureCurrencyDisplay(value: string) {
  if (!value) {
    return "R$ 0,00";
  }

  if (value.startsWith("R$")) {
    return value;
  }

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(parseFormattedNumber(value));
}

function maskCurrency(value: string) {
  const digits = value.replace(/\D/g, "");
  const trimmed = trimLeadingZeros(digits);
  const cents = Number(trimmed || "0") / 100;

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(cents);
}

function sanitizeInteger(value: string) {
  const digits = value.replace(/\D/g, "");
  return trimLeadingZeros(digits);
}

function sanitizeDecimal(value: string) {
  const normalized = value.replace(/\./g, ",");
  const cleaned = normalized.replace(/[^\d,]/g, "");
  const parts = cleaned.split(",");
  const integerPart = trimLeadingZeros(parts[0] || "");
  const decimalPart = parts.slice(1).join("").slice(0, 2);

  if (cleaned.includes(",")) {
    return `${integerPart || "0"},${decimalPart}`;
  }

  return integerPart;
}

function trimLeadingZeros(value: string) {
  const trimmed = value.replace(/^0+(?=\d)/, "");
  return trimmed === "" ? "0" : trimmed;
}
