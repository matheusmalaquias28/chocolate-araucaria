import { Preloader } from "@/components/sections/Preloader";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Cacau } from "@/components/sections/Cacau";
import { Fabrica } from "@/components/sections/Fabrica";
import { Produtos } from "@/components/sections/Produtos";
import { Cidade } from "@/components/sections/Cidade";
import { Manifesto } from "@/components/sections/Manifesto";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <Cacau />
        <Fabrica />
        <Produtos />
        <Cidade />
        <Manifesto />
      </main>
      <Footer />
    </>
  );
}
