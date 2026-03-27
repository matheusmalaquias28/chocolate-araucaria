import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "@/styles/globals.css";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";

/* ── Fonts ── */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

// Cormorant Garamond via Google Fonts
import { Cormorant_Garamond } from "next/font/google";
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  preload: true,
});

/* ── Metadata ── */
export const metadata: Metadata = {
  title: {
    default: "Chocolate Araucária — Desde 1991, Campos do Jordão",
    template: "%s | Chocolate Araucária",
  },
  description:
    "Fábrica artesanal de chocolate em Campos do Jordão desde 1991. Visite nossa fábrica, prove nossos chocolates e leve a Suíça Brasileira com você.",
  keywords: [
    "chocolate artesanal",
    "Campos do Jordão",
    "fábrica de chocolate",
    "chocolate premium",
    "Suíça Brasileira",
    "Chocolate Araucária",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://chocolatearaucaria.com.br",
    siteName: "Chocolate Araucária",
    title: "Chocolate Araucária — Desde 1991, Campos do Jordão",
    description:
      "Fábrica artesanal de chocolate em Campos do Jordão desde 1991.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Chocolate Araucária",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#4A2716",
  width: "device-width",
  initialScale: 1,
};

/* ── Layout ── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <body>
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
