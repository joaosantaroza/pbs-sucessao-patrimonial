import { BookOpen } from "lucide-react";
import { SectionTag } from "@/components/shared/SectionTag";
import { Reveal } from "@/components/shared/Reveal";

interface Fundamento {
  sigla: string;
  descricao: string;
}

const fundamentos: Fundamento[] = [
  {
    sigla: "Art. 40, §§ 4º e 5º LEF",
    descricao: "Lei 6.830/80",
  },
  {
    sigla: "Súmula 314 do STJ",
    descricao: "Regra do 1+5",
  },
  {
    sigla: "REsp 1.340.553/RS",
    descricao: "Temas 566-569 STJ (rito repetitivo)",
  },
  {
    sigla: "Art. 156, V do CTN",
    descricao: "Extingue o próprio crédito tributário",
  },
];

/**
 * Base legal — grid 2x2 de cards com os fundamentos jurídicos invocados.
 */
export function Fundamentos() {
  return (
    <section
      id="fundamentos"
      aria-labelledby="fundamentos-title"
      className="py-24 sm:py-32"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <Reveal>
            <SectionTag>Base Legal</SectionTag>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="fundamentos-title"
              className="text-balance text-3xl font-extrabold leading-tight text-pbs-vinho sm:text-4xl md:text-5xl"
            >
              Não é manobra. É lei consolidada.
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {fundamentos.map((f, i) => (
            <Reveal key={f.sigla} delay={0.08 * i}>
              <article className="group flex h-full items-start gap-5 rounded-pbs border border-black/5 bg-pbs-surface p-7 shadow-pbs-card transition-all hover:border-pbs-dourado/40 hover:shadow-pbs-card-hover">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-pbs-vinho text-pbs-dourado">
                  <BookOpen
                    className="h-5 w-5"
                    aria-hidden="true"
                    strokeWidth={1.75}
                  />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-pbs-vinho">
                    {f.sigla}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-pbs-text-muted">
                    {f.descricao}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
