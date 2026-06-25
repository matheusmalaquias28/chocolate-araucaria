import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "@/styles/globals.css";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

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
      "Fábrica artesanal de chocolate em Campos do Jordão desde 1991. Visite nossa fábrica, prove nossos chocolates e leve a Suíça Brasileira com você.",
    images: [
      {
        url: "https://chocolatearaucaria.com.br/images/bg-desktop-araucaria.jpg",
        width: 1200,
        height: 630,
        alt: "Chocolate Araucária — Fábrica artesanal em Campos do Jordão desde 1991",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chocolate Araucária — Desde 1991, Campos do Jordão",
    description:
      "Fábrica artesanal de chocolate em Campos do Jordão desde 1991. Visite nossa fábrica, prove nossos chocolates e leve a Suíça Brasileira com você.",
    images: [
      "https://chocolatearaucaria.com.br/images/bg-desktop-araucaria.jpg",
    ],
  },
  icons: {
    icon: [
      { url: "/images/favicon.png", type: "image/png" },
    ],
    apple: [
      { url: "/images/favicon.png", type: "image/png" },
    ],
    shortcut: "/images/favicon.png",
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

const schemaOrg = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "FoodEstablishment"],
      "@id": "https://chocolatearaucaria.com.br/#organization",
      "name": "Chocolate Araucária",
      "description":
        "Fábrica artesanal de chocolate em Campos do Jordão desde 1991. Produzimos chocolates artesanais com cacau de alta qualidade na Suíça Brasileira.",
      "foundingDate": "1991",
      "url": "https://chocolatearaucaria.com.br",
      "logo": {
        "@type": "ImageObject",
        "url": "https://chocolatearaucaria.com.br/images/logo-chocolate-araucaria.svg",
      },
      "image": "https://chocolatearaucaria.com.br/images/bg-desktop-araucaria.jpg",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Rua Djalma Forjaz, 93",
        "addressLocality": "Campos do Jordão",
        "addressRegion": "SP",
        "postalCode": "12460-000",
        "addressCountry": "BR",
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": -22.7394,
        "longitude": -45.5916,
      },
      "servesCuisine": "Chocolate artesanal",
      "priceRange": "$$",
      "openingHours": "Mo-Su 09:00-20:00",
      "sameAs": [
        "https://instagram.com/chocolatearaucaria",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://chocolatearaucaria.com.br/#website",
      "url": "https://chocolatearaucaria.com.br",
      "name": "Chocolate Araucária",
      "publisher": { "@id": "https://chocolatearaucaria.com.br/#organization" },
      "inLanguage": "pt-BR",
    },
  ],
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
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18101780062"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18101780062');
          `}
        </Script>
        <SmoothScrollProvider>
          <CustomCursor />
          <WhatsAppButton />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
