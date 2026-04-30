"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SideRailAd } from "@/components/ui/side-rail-ad";

type ThemeName = "light" | "dark";
type AccentName = "blue" | "green" | "slate";

const themes: Array<{ value: ThemeName; label: string; icon: string }> = [
  { value: "light", label: "Claro", icon: "light" },
  { value: "dark", label: "Escuro", icon: "dark" },
];

const accents: Array<{ value: AccentName; label: string; swatch: string }> = [
  { value: "blue", label: "Azul", swatch: "#2563eb" },
  { value: "green", label: "Verde", swatch: "#0f766e" },
  { value: "slate", label: "Cinza", swatch: "#475569" },
];

const navSections = [
  {
    title: "Navegacao",
    links: [
      { href: "/", label: "Inicio" },
      { href: "/#calculadoras", label: "Calculadoras" },
      { href: "/#precificacao", label: "Precificacao" },
      { href: "/#dev", label: "Dev" },
      { href: "/#conversores", label: "Conversores" },
      { href: "/#tools", label: "Tools" },
    ],
  },
  {
    title: "Calculadoras",
    links: [
      {
        href: "/calculadoras/financiamento-veiculo",
        label: "Calculadora de financiamento de veiculo",
      },
      {
        href: "/calculadoras/juros-compostos",
        label: "Calculadora de juros compostos",
      },
      {
        href: "/calculadoras/simulador-investimento",
        label: "Simulador de investimento",
      },
      {
        href: "/calculadoras/margem-lucro",
        label: "Calculadora de margem de lucro",
      },
    ],
  },
  {
    title: "Precificacao",
    links: [
      {
        href: "/precificacao/freelancer",
        label: "Calculadora de preco para freelancer",
      },
      {
        href: "/precificacao/produto",
        label: "Calculadora de preco de produto",
      },
      {
        href: "/precificacao/servico",
        label: "Calculadora de preco de servico",
      },
    ],
  },
  {
    title: "Dev",
    links: [
      {
        href: "/dev/json-formatter",
        label: "JSON Formatter",
      },
      {
        href: "/dev/sql-formatter",
        label: "SQL Formatter",
      },
      {
        href: "/dev/base64",
        label: "Base64 Encoder and Decoder",
      },
      {
        href: "/dev/timestamp",
        label: "Unix Timestamp Converter",
      },
    ],
  },
  {
    title: "Conversores",
    links: [
      {
        href: "/conversores/css",
        label: "Conversor de unidades CSS",
      },
      {
        href: "/conversores/base-numerica",
        label: "Conversor de bases numericas",
      },
      {
        href: "/conversores/fisica",
        label: "Conversor de unidades fisicas",
      },
    ],
  },
  {
    title: "Tools",
    links: [
      {
        href: "/tools/contador-palavras",
        label: "Contador de palavras",
      },
      {
        href: "/tools/sorteador",
        label: "Sorteador de numeros e nomes",
      },
      {
        href: "/tools/cpf-cnpj",
        label: "Gerador de CPF e CNPJ",
      },
    ],
  },
];

export function NavigationShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot);
  const accent = useSyncExternalStore(subscribeTheme, getAccentSnapshot, getAccentServerSnapshot);

  const applyTheme = (nextTheme: ThemeName) => {
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("uo-theme", nextTheme);
    window.dispatchEvent(new Event("uo-theme-change"));
  };

  const applyAccent = (nextAccent: AccentName) => {
    document.documentElement.setAttribute("data-accent", nextAccent);
    localStorage.setItem("uo-accent", nextAccent);
    window.dispatchEvent(new Event("uo-theme-change"));
  };

  const resetTheme = () => {
    applyTheme("light");
    applyAccent("blue");
  };

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!themeMenuRef.current) {
        return;
      }

      if (!themeMenuRef.current.contains(event.target as Node)) {
        setIsThemeMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur">
        <div className="shell flex h-14 items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls="site-menu"
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setIsOpen((current) => !current)}
              className="ui-button-secondary ui-icon-button inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] transition"
            >
              <span className="flex flex-col gap-1">
                <span className="block h-0.5 w-4 bg-current" />
                <span className="block h-0.5 w-4 bg-current" />
                <span className="block h-0.5 w-4 bg-current" />
              </span>
            </button>

            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)] text-sm font-bold text-white">
                UO
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Utilitarios Online</p>
                <p className="text-xs text-[var(--muted)]">Ferramentas rapidas e sem login</p>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <div ref={themeMenuRef} className="relative hidden sm:block">
              <button
                type="button"
                aria-expanded={isThemeMenuOpen}
                aria-label="Abrir opcoes de tema"
                onClick={() => setIsThemeMenuOpen((current) => !current)}
                className="ui-button-secondary inline-flex h-9 items-center justify-center rounded-lg border border-[var(--border)] px-3 text-sm font-semibold transition"
              >
                Aparencia
              </button>

              <div
                className={`absolute right-0 top-11 z-50 w-[220px] rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-xl transition duration-150 ease-out ${
                  isThemeMenuOpen
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-1 opacity-0"
                }`}
              >
                <ThemeControls
                  currentTheme={theme}
                  currentAccent={accent}
                  onSelectTheme={applyTheme}
                  onSelectAccent={applyAccent}
                  onReset={resetTheme}
                  stacked
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-30 bg-slate-950/30 transition ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <aside
        id="site-menu"
        className={`fixed inset-y-0 left-0 z-40 flex w-[284px] max-w-[84vw] flex-col border-r border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl transition-transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-900">Menu</p>
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={() => setIsOpen(false)}
            className="ui-button-secondary ui-icon-button inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] transition"
          >
            x
          </button>
        </div>

        <div className="mt-4">
          <ThemeControls
            currentTheme={theme}
            currentAccent={accent}
            onSelectTheme={applyTheme}
            onSelectAccent={applyAccent}
            onReset={resetTheme}
            fullWidth
            stacked
          />
        </div>

        <div className="mt-6 flex-1 space-y-6 overflow-y-auto pr-1">
          {navSections.map((section) => (
            <div key={section.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                {section.title}
              </p>
              <div className="mt-3 space-y-1">
                {section.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {shouldShowSideRail(pathname) ? <SideRailAd label="Faixa lateral" /> : null}

      <main className="pt-[4.5rem] pb-10">{children}</main>
    </div>
  );
}

function shouldShowSideRail(pathname: string) {
  return pathname.startsWith("/calculadoras/") || pathname.startsWith("/precificacao/");
}

function ThemeControls({
  currentTheme,
  currentAccent,
  onSelectTheme,
  onSelectAccent,
  onReset,
  fullWidth = false,
  stacked = false,
}: {
  currentTheme: ThemeName;
  currentAccent: AccentName;
  onSelectTheme: (theme: ThemeName) => void;
  onSelectAccent: (accent: AccentName) => void;
  onReset: () => void;
  fullWidth?: boolean;
  stacked?: boolean;
}) {
  return (
    <div
      className={`flex gap-1.5 ${
        stacked ? "w-full flex-col items-stretch" : `items-center ${fullWidth ? "w-full flex-wrap" : ""}`
      }`}
    >
      <div className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1">
        {themes.map((item) => {
          const isActive = currentTheme === item.value;

          return (
            <button
              key={item.value}
              type="button"
              aria-label={`Ativar tema ${item.label}`}
              aria-pressed={isActive}
              onClick={() => onSelectTheme(item.value)}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-md text-sm transition ${
                isActive
                  ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                  : "ui-button-secondary text-slate-700"
              }`}
            >
              <ThemeIcon kind={item.icon} />
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1">
        {accents.map((item) => {
          const isActive = currentAccent === item.value;

          return (
            <button
              key={item.value}
              type="button"
              aria-label={`Ativar cor ${item.label}`}
              aria-pressed={isActive}
              onClick={() => onSelectAccent(item.value)}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-md border transition ${
                isActive
                  ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                  : "ui-button-secondary border-transparent"
              }`}
            >
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 rounded-full"
                style={{ backgroundColor: item.swatch }}
              />
            </button>
          );
        })}
      </div>

      <button
        type="button"
        aria-label="Redefinir tema"
        onClick={onReset}
        className={`ui-button-secondary inline-flex h-8 items-center justify-center rounded-lg border border-[var(--border)] px-2.5 text-xs font-semibold transition ${
          stacked ? "w-full" : fullWidth ? "ml-auto" : ""
        }`}
      >
        Reset
      </button>
    </div>
  );
}

function subscribeTheme(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener("uo-theme-change", callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("uo-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): ThemeName {
  if (typeof window === "undefined") {
    return "light";
  }

  return (
    (document.documentElement.getAttribute("data-theme") as ThemeName | null) ||
    (localStorage.getItem("uo-theme") as ThemeName | null) ||
    "light"
  );
}

function getAccentSnapshot(): AccentName {
  if (typeof window === "undefined") {
    return "blue";
  }

  return (
    (document.documentElement.getAttribute("data-accent") as AccentName | null) ||
    (localStorage.getItem("uo-accent") as AccentName | null) ||
    "blue"
  );
}

function getThemeServerSnapshot(): ThemeName {
  return "light";
}

function getAccentServerSnapshot(): AccentName {
  return "blue";
}

function ThemeIcon({ kind }: { kind: string }) {
  if (kind === "light") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current">
        <circle cx="12" cy="12" r="4" strokeWidth="1.8" />
        <path
          strokeLinecap="round"
          strokeWidth="1.8"
          d="M12 2.5v2.2M12 19.3v2.2M21.5 12h-2.2M4.7 12H2.5M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6M18.7 18.7l-1.6-1.6M6.9 6.9L5.3 5.3"
        />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
      <path d="M14.6 2.8a8.9 8.9 0 1 0 6.6 14.4A9.7 9.7 0 0 1 14.6 2.8Z" />
    </svg>
  );
}
