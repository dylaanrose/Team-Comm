import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import { FocusFrame } from "@/components/FocusFrame";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PackProvider } from "@/components/PackContext";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", axes: ["opsz"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  // Adresse publique du site : sert aux liens des images de partage (aperçu du lien sur WhatsApp, Facebook, LinkedIn…).
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "https://lateamcomm.fr"),
  title: { default: "La Team Comm, communication et sites web pour clubs de sport", template: "%s | La Team Comm" },
  description: "Affiches, résultats, photos, vidéos et sites web pour les clubs amateurs. Packs dès 290 € par mois, sites dès 490 €.",
  openGraph: { type: "website", locale: "fr_FR", siteName: "La Team Comm" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#0a0a0a", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${bebas.variable} ${inter.variable} antialiased`}>
      <body>
        <a href="#contenu-page" className="fixed top-2 left-2 z-50 -translate-y-20 bg-bleu px-4 py-3 font-bold text-noir focus:translate-y-0">Aller au contenu</a>
        <PackProvider>
          <Header />
          <main id="contenu-page">{children}</main>
          <Footer />
        </PackProvider>
        <FocusFrame />
        <SmoothScroll />
      </body>
    </html>
  );
}
