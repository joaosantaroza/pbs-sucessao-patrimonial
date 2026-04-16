import { Helmet } from "react-helmet-async";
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
      <Helmet>
        <title>
          PBS Sucessão Patrimonial — Extinção Judicial de Dívidas Fiscais
          Prescritas
        </title>
        <meta
          name="description"
          content="Análise jurídica e contábil para identificar prescrição intercorrente em execuções fiscais federais. Tapejara/PR. OAB/PR 81.381."
        />
        <meta name="robots" content="index, follow" />
      </Helmet>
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
