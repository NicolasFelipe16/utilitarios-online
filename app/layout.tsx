import type { Metadata } from "next";
import { NavigationShell } from "@/components/site/navigation-shell";
import { siteUrl } from "@/lib/site-config";
import "./globals.css";

const themeInitScript = `
  (function () {
    try {
      var theme = localStorage.getItem("uo-theme") || "light";
      var accent = localStorage.getItem("uo-accent") || "blue";
      document.documentElement.setAttribute("data-theme", theme);
      document.documentElement.setAttribute("data-accent", accent);
    } catch (error) {
      document.documentElement.setAttribute("data-theme", "light");
      document.documentElement.setAttribute("data-accent", "blue");
    }
  })();
`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Utilitarios Online",
    template: "%s | Utilitarios Online",
  },
  description:
    "Ferramentas online simples e rapidas para calcular, converter e resolver tarefas do dia a dia.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Utilitarios Online",
    description:
      "Hub de ferramentas online com foco em velocidade, simplicidade e uso imediato.",
    url: siteUrl,
    siteName: "Utilitarios Online",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <NavigationShell>{children}</NavigationShell>
      </body>
    </html>
  );
}
