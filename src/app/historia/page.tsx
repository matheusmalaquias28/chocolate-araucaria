import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { HeroHistoria } from "@/components/sections/historia/HeroHistoria";
import { MaiasSection } from "@/components/sections/historia/MaiasSection";
import { CortezSection } from "@/components/sections/historia/CortezSection";
import { CorteSection } from "@/components/sections/historia/CorteSection";
import { VanHoutenSection } from "@/components/sections/historia/VanHoutenSection";
import { ChocolatePerfeitoSection } from "@/components/sections/historia/ChocolatePerfeitoSection";
import { ClosingAraucaria } from "@/components/sections/historia/ClosingAraucaria";

export const metadata: Metadata = {
  title: "A História do Chocolate",
  description:
    "Da civilização Maia à Suíça — a fascinante jornada do cacau pelo mundo, contada pela Chocolate Araucária desde 1991.",
  openGraph: {
    title: "A História do Chocolate — Da civilização Maia à Suíça Brasileira",
    description:
      "Como o cacau percorreu séculos e continentes até chegar a Campos do Jordão. A história completa do chocolate, contada pela Chocolate Araucária.",
    url: "https://chocolatearaucaria.com.br/historia",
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
      "name": "A História do Chocolate",
      "item": "https://chocolatearaucaria.com.br/historia",
    },
  ],
};

export default function HistoriaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />
      <main>
        <HeroHistoria />
        <MaiasSection />
        <CortezSection />
        <CorteSection />
        <VanHoutenSection />
        <ChocolatePerfeitoSection />
        <ClosingAraucaria />
      </main>
      <Footer />
    </>
  );
}
