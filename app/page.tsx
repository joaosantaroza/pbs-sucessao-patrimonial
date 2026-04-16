import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Problema } from "@/components/sections/Problema";
import { Fases } from "@/components/sections/Fases";
import { Fundamentos } from "@/components/sections/Fundamentos";
import { Equipe } from "@/components/sections/Equipe";
import { Fluxo } from "@/components/sections/Fluxo";
import { FAQ } from "@/components/sections/FAQ";
import { ContatoForm } from "@/components/sections/ContatoForm";
import { Footer } from "@/components/sections/Footer";

/**
 * Página inicial one-page: composição das 10 seções institucionais.
 */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problema />
        <Fases />
        <Fundamentos />
        <Equipe />
        <Fluxo />
        <FAQ />
        <ContatoForm />
      </main>
      <Footer />
    </>
  );
}
