"use client";

import { ShieldCheck } from "lucide-react";
import { SectionTag } from "@/components/shared/SectionTag";
import { CTAButton } from "@/components/shared/CTAButton";
import { Reveal } from "@/components/shared/Reveal";

/**
 * Hero principal — apresenta proposta de valor e dois CTAs.
 * Fundo vinho com textura de ruído sutil via SVG inline.
 */
export function Hero() {
  return (
    <section
      id="topo"
      aria-labelledby="hero-title"
      className="pbs-noise relative overflow-hidden pt-32 pb-24 text-white sm:pt-40 sm:pb-32"
    >
      {/* Detalhe decorativo dourado em diagonal */}
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-20 h-80 w-80 rounded-full bg-pbs-dourado/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-pbs-dourado/10 blur-3xl"
      />

      <div className="container relative mx-auto max-w-5xl px-6">
        <Reveal>
          <SectionTag className="text-pbs-dourado-claro">
            Prescrição Intercorrente · Dívidas Fiscais Federais
          </SectionTag>
        </Reveal>

        <Reveal delay={0.05}>
          <h1
            id="hero-title"
            className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Sua execução fiscal pode estar prescrita há anos —{" "}
            <span className="text-pbs-dourado-claro">
              e ninguém te avisou.
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            Análise jurídica e contábil conjunta para identificar e extinguir
            judicialmente dívidas federais paradas há mais de 5 anos no eProc
            TRF4.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <CTAButton
              href="#contato"
              variant="primary"
              size="lg"
              withArrow
              className="group"
            >
              Quero saber se meu caso se aplica
            </CTAButton>
            <CTAButton
              href="#problema"
              variant="outline"
              size="lg"
            >
              Como funciona
            </CTAButton>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-14 inline-flex max-w-xl items-start gap-4 rounded-pbs border border-white/15 bg-white/5 p-5 backdrop-blur">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-pbs-dourado-claro"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-white/90">
              <span className="font-semibold text-pbs-dourado-claro">
                Validado em caso real — TJPR 21/11/2024
              </span>
              <span className="mx-2 text-white/40" aria-hidden="true">
                ·
              </span>
              <span>9/9 pontos convergiram com a sentença</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
