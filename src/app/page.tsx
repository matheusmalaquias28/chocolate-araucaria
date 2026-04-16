import { Preloader } from "@/components/sections/Preloader";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Cacau } from "@/components/sections/Cacau";
import { Fabrica } from "@/components/sections/Fabrica";
import { ChocolateReveal } from "@/components/sections/ChocolateReveal";
import { Produtos } from "@/components/sections/Produtos";
import { Cidade } from "@/components/sections/Cidade";
import { Manifesto } from "@/components/sections/Manifesto";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Qual é o horário de funcionamento das lojas?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nossas lojas funcionam todos os dias, incluindo feriados, das 9h às 20h. A loja da fábrica na Rua Djalma Forjaz, 93 segue o mesmo horário e permite que você assista à produção através dos vidros.",
      },
    },
    {
      "@type": "Question",
      "name": "Posso visitar a fábrica de chocolate?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sim! Nossa fábrica é aberta ao público todos os dias. Você pode observar a equipe trabalhando através dos vidros, explorar o espaço cultural e entender como o chocolate é feito — da amêndoa à barra. A entrada é gratuita.",
      },
    },
    {
      "@type": "Question",
      "name": "Onde ficam as lojas da Chocolate Araucária?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Temos três lojas: a Loja Araucária (fábrica) na Rua Djalma Forjaz, 93, Centro de Campos do Jordão; a Chocolate Araucária Portal ao lado do Portal de Campos do Jordão; e a Araucária Santo Antônio no Centro de Santo Antônio do Pinhal.",
      },
    },
    {
      "@type": "Question",
      "name": "Quais tipos de chocolate vocês produzem?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Produzimos uma ampla linha de chocolates artesanais: barras, bombons, trufas, tabletes, chocolates recheados e presentes especiais. Todos feitos com cacau selecionado, seguindo a tradição de mais de 35 anos em Campos do Jordão.",
      },
    },
    {
      "@type": "Question",
      "name": "Vocês fazem entregas ou enviam pelos Correios?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Para informações sobre envio e entrega, entre em contato diretamente com nossas lojas pelo Instagram @chocolatearaucaria ou visite-nos presencialmente. Nossos produtos também estão disponíveis para compra nas três unidades.",
      },
    },
    {
      "@type": "Question",
      "name": "Por que Campos do Jordão é ideal para produzir chocolate?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "O clima frio da Serra da Mantiqueira — que rendeu a Campos do Jordão o apelido de 'Suíça Brasileira' — cria condições perfeitas para a produção e conservação do chocolate artesanal. Foi justamente essa vocação natural que inspirou a fundação da Chocolate Araucária em 1991.",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <Cacau />
        <Fabrica />
        <ChocolateReveal />
        <Produtos />
        <Cidade />
        <Manifesto />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
