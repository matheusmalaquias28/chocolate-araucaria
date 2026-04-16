import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { HeroSobre } from "@/components/sections/sobre/HeroSobre";
import { OrigemSection } from "@/components/sections/sobre/OrigemSection";
import { NumerosSection } from "@/components/sections/sobre/NumerosSection";
import { FabricaSection } from "@/components/sections/sobre/FabricaSection";
import { VisiteSection } from "@/components/sections/sobre/VisiteSection";
import { ClosingSobre } from "@/components/sections/sobre/ClosingSobre";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a história da Chocolate Araucária, fábrica artesanal fundada em 1991 em Campos do Jordão, São Paulo. Mais de 35 anos produzindo chocolate artesanal na Suíça Brasileira.",
  openGraph: {
    title: "Sobre a Chocolate Araucária — Fábrica desde 1991",
    description:
      "Conheça a fábrica artesanal de chocolate fundada em 1991 em Campos do Jordão. Visite nossa loja, assista à produção e descubra a história de 35 anos de tradição.",
    url: "https://chocolatearaucaria.com.br/sobre",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Início",
      "item": "https://chocolatearaucaria.com.br",
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Sobre",
      "item": "https://chocolatearaucaria.com.br/sobre",
    },
  ],
};

export default function SobrePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />
      <main>
        <HeroSobre />
        <OrigemSection />
        <NumerosSection />
        <FabricaSection />
        <VisiteSection />
        <ClosingSobre />
      </main>
      <Footer />
    </>
  );
}
