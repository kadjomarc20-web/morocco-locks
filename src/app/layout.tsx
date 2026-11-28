import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { salon } from "@/content/salon";
import { siteUrl } from "@/lib/site";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], style: ["normal", "italic"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

// Référencement : titre et description de base (chaque page peut les préciser)
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${salon.nom} — Tresses à Fès, femmes et hommes`, template: `%s · ${salon.nom}` },
  description: salon.description,
  keywords: [...salon.motsCles],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "fr_MA", siteName: salon.nom, url: "/" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fffbfa" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1215" },
  ],
};

// Marque le document « js » avant l'affichage : le hero passe en mode scroll story sans clignoter.
const scriptJs = "document.documentElement.classList.add('js')";

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Clé de sécurité de la visite (posée par src/proxy.ts) : autorise ce petit script, et lui seul
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="fr" className={`${fraunces.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: scriptJs }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
