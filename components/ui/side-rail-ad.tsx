type SideRailAdProps = {
  label: string;
};

export function SideRailAd({ label }: SideRailAdProps) {
  return (
    <aside
      aria-label={label}
      className="side-rail-ad fixed top-24 z-20 hidden w-[120px]"
    >
      <div className="ad-slot flex min-h-[600px] flex-col items-center justify-center px-3 py-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">
          Anuncio lateral
        </p>
        <p className="mt-2 text-xs text-[var(--muted)]">{label}</p>
      </div>
    </aside>
  );
}
