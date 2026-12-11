import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Anton, Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { salon } from "@/content/salon";
import { siteUrl } from "@/lib/site";
import { scriptTete } from "@/lib/scripts-tete";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], style: ["normal", "italic"], display: "swap" });
// Anton : les grands titres hauts et serrés (inspiration « LUXE ») ; Fraunces : italique d'accent ; Manrope : texte
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400", display: "swap" });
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
    { media: "(prefers-color-scheme: light)", color: "#fbf3ef" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1215" },
  ],
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Clé de sécurité de la visite (posée par src/proxy.ts) : autorise le script de tête, et lui seul
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="fr" className={`${anton.variable} ${fraunces.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: scriptTete }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
