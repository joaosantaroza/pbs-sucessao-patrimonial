import { Check } from "lucide-react";
import { SectionTag } from "@/components/shared/SectionTag";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

interface Fase {
  numero: string;
  titulo: string;
  badge: string;
  subtitulo: string;
  itens: string[];
  footer?: string;
}

const fases: Fase[] = [
  {
    numero: "01",
    titulo: "Análise de Viabilidade",
    badge: "R$ 300 a R$ 500 · 5 dias úteis",
    subtitulo: "Você paga para saber a verdade",
    itens: [
      "Análise jurídica completa do processo no eProc TRF4",
      "Análise contábil da origem dos débitos",
      "Linha do tempo de todos os atos processuais",
      "Diagnóstico de prescrição + outras defesas",
      "Parecer escrito assinado pelo advogado e pelo contador",
      "Recomendação técnica fundamentada",
    ],
    footer: "Independentemente do resultado, você sai com clareza.",
  },
  {
    numero: "02",
    titulo: "Honorários de Êxito",
    badge: "5% a 10% · só após trânsito em julgado",
    subtitulo: "Você só paga se a dívida for extinta",
    itens: [
      "Elaboração e protocolo da petição de prescrição",
      "Acompanhamento até o trânsito em julgado",
      "Recursos e medidas cabíveis",
      "Honorários para ajuizamento: 1 salário mínimo (até 3x)",
      "Sem pagamento antecipado do principal",
      "Resultado primeiro, honorários depois",
    ],
  },
];

/**
 * Seção "As duas fases" — cards grandes lado a lado com itens da Fase 1 e 2.
 */
export function Fases() {
  return (
    <section
      id="fases"
      aria-labelledby="fases-title"
      className="bg-white py-24 sm:py-32"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <Reveal>
            <SectionTag>Como trabalhamos</SectionTag>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="fases-title"
              className="text-balance text-3xl font-extrabold leading-tight text-pbs-vinho sm:text-4xl md:text-5xl"
            >
              Duas fases. Sem promessas. Sem pegadinhas.
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {fases.map((fase, i) => (
            <Reveal key={fase.numero} delay={0.1 + i * 0.08}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-pbs border border-black/5 bg-pbs-surface p-8 shadow-pbs-card sm:p-10"
                )}
              >
                <span
                  className="absolute -top-4 left-8 text-6xl font-extrabold text-pbs-dourado/20"
                  aria-hidden="true"
                >
                  {fase.numero}
                </span>

                <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-pbs-dourado">
                  <span aria-hidden="true" className="h-px w-6 bg-pbs-dourado" />
                  Fase {fase.numero}
                </div>

                <h3 className="mt-3 text-2xl font-extrabold text-pbs-vinho sm:text-3xl">
                  {fase.titulo}
                </h3>

                <div className="mt-5 inline-flex w-fit items-center rounded-full bg-pbs-dourado/15 px-4 py-1.5 text-sm font-bold text-pbs-vinho-dark">
                  {fase.badge}
                </div>

                <p className="mt-5 text-lg font-semibold text-pbs-text">
                  {fase.subtitulo}
                </p>

                <ul className="mt-6 space-y-3" role="list">
                  {fase.itens.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pbs-dourado/20"
                        aria-hidden="true"
                      >
                        <Check
                          className="h-3 w-3 text-pbs-dourado"
                          strokeWidth={3}
                        />
                      </span>
                      <span className="text-base leading-relaxed text-pbs-text">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {fase.footer && (
                  <p className="mt-auto pt-8 text-base italic leading-relaxed text-pbs-vinho">
                    “{fase.footer}”
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
