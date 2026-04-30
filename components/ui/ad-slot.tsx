type AdSlotProps = {
  label: string;
  className?: string;
};

export function AdSlot({ label, className = "" }: AdSlotProps) {
  return (
    <aside aria-label={label} className={`ad-slot px-4 py-3 text-center ${className}`.trim()}>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">
        Espaco para anuncio
      </p>
      <p className="mt-1 text-xs text-[var(--muted)]">{label}</p>
    </aside>
  );
}
