"use client";

import { useLayoutEffect, useRef, useState } from "react";

type ResultValueProps = {
  value: string;
  tone?: "primary" | "secondary";
};

const PRIMARY_SIZES = [
  "mt-2 text-4xl sm:text-5xl",
  "mt-2 text-3xl sm:text-4xl",
  "mt-2 text-2xl sm:text-3xl",
  "mt-2 text-xl sm:text-2xl",
];

const SECONDARY_SIZES = [
  "mt-2 text-2xl",
  "mt-2 text-xl",
  "mt-2 text-lg",
];

const COMPACT_LABELS = [
  { value: 1_000_000_000_000, singular: "trilhao", plural: "trilhoes" },
  { value: 1_000_000_000, singular: "bilhao", plural: "bilhoes" },
  { value: 1_000_000, singular: "milhao", plural: "milhoes" },
  { value: 1_000, singular: "mil", plural: "mil" },
];

function parseDisplayNumber(value: string) {
  const normalized = value
    .replace(/\s/g, "")
    .replace("R$", "")
    .replace(/\./g, "")
    .replace(",", ".")
    .replace(/[^\d.-]/g, "");

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

function formatCompactNumber(baseValue: number, decimals: number) {
  const absValue = Math.abs(baseValue);

  for (const item of COMPACT_LABELS) {
    if (absValue >= item.value) {
      const compactValue = baseValue / item.value;
      const formattedNumber = compactValue.toLocaleString("pt-BR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: decimals,
      });
      const label = Math.abs(compactValue) >= 2 || item.singular === item.plural ? item.plural : item.singular;

      return `${formattedNumber} ${label}`;
    }
  }

  return baseValue.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function buildCompactCandidates(value: string) {
  const numericValue = parseDisplayNumber(value);

  if (numericValue === null) {
    return [value];
  }

  const prefix = value.includes("R$") ? "R$ " : "";
  const compactBase = formatCompactNumber(numericValue, 1);
  const compactRounded = formatCompactNumber(numericValue, 0);

  return Array.from(new Set([`${prefix}${compactBase}`, `${prefix}${compactRounded}`]));
}

export function ResultValue({ value, tone = "primary" }: ResultValueProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const sizes = tone === "primary" ? PRIMARY_SIZES : SECONDARY_SIZES;
  const [display, setDisplay] = useState({ sizeIndex: 0, renderedValue: value });

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const measure = measureRef.current;

    if (!wrapper || !measure) {
      return;
    }

    const calculate = () => {
      const availableWidth = wrapper.clientWidth;

      for (let index = 0; index < sizes.length; index += 1) {
        measure.className = `pointer-events-none fixed left-0 top-0 -z-10 whitespace-nowrap opacity-0 ${sizes[index]} font-bold tracking-tight`;
        measure.textContent = value;

        if (measure.scrollWidth <= availableWidth) {
          setDisplay((current) =>
            current.sizeIndex === index && current.renderedValue === value
              ? current
              : { sizeIndex: index, renderedValue: value },
          );
          return;
        }
      }

      const lastSizeIndex = sizes.length - 1;
      measure.className = `pointer-events-none fixed left-0 top-0 -z-10 whitespace-nowrap opacity-0 ${sizes[lastSizeIndex]} font-bold tracking-tight`;

      for (const compactValue of buildCompactCandidates(value)) {
        measure.textContent = compactValue;

        if (measure.scrollWidth <= availableWidth) {
          setDisplay((current) =>
            current.sizeIndex === lastSizeIndex && current.renderedValue === compactValue
              ? current
              : { sizeIndex: lastSizeIndex, renderedValue: compactValue },
          );
          return;
        }
      }

      const fallbackValue = buildCompactCandidates(value).at(-1) ?? value;

      setDisplay((current) =>
        current.sizeIndex === lastSizeIndex && current.renderedValue === fallbackValue
          ? current
          : { sizeIndex: lastSizeIndex, renderedValue: fallbackValue },
      );
    };

    calculate();

    const observer = new ResizeObserver(() => {
      calculate();
    });

    observer.observe(wrapper);

    return () => {
      observer.disconnect();
    };
  }, [sizes, value]);

  return (
    <div ref={wrapperRef} className="min-w-0 w-full overflow-hidden">
      <p
        title={value}
        className={`${sizes[display.sizeIndex]} block w-full overflow-hidden whitespace-nowrap font-bold tracking-tight text-slate-950`}
      >
        {display.renderedValue}
      </p>
      <span
        ref={measureRef}
        className="pointer-events-none fixed left-0 top-0 -z-10 whitespace-nowrap opacity-0"
      >
        {display.renderedValue}
      </span>
    </div>
  );
}
