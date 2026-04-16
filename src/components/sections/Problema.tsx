import { FileText, Scale, Search, type LucideIcon } from "lucide-react";
import { SectionTag } from "@/components/shared/SectionTag";
import { Reveal } from "@/components/shared/Reveal";

interface ProblemaCard {
  icon: LucideIcon;
  titulo: string;
  descricao: string;
}

const cards: ProblemaCard[] = [
  {
    icon: FileText,
    titulo: "Processo parado há anos",
    descricao:
      "Execução fiscal sem movimentação do credor há mais de 5 anos.",
  },
  {
    icon: Scale,
    titulo: "Lei extingue o crédito",
    descricao:
      "Art. 156, V do CTN combinado com art. 40 da LEF.",
  },
  {
    icon: Search,
    titulo: "Quase ninguém olha",
    descricao:
      "Maioria dos escritórios não atua nesta especialidade.",
  },
];

/**
 * Seção "O cenário" — apresenta três cards do problema.
 */
export function Problema() {
  return (
    <section
      id="problema"
      aria-labelledby="problema-title"
      className="py-24 sm:py-32"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <Reveal>
            <SectionTag>O Cenário</SectionTag>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="problema-title"
              className="text-balance text-3xl font-extrabold leading-tight text-pbs-vinho sm:text-4xl md:text-5xl"
            >
              Você pode estar carregando uma dívida que juridicamente já não
              existe.
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.titulo} delay={0.1 + i * 0.08}>
                <article className="group h-full rounded-pbs border border-black/5 bg-pbs-surface p-8 shadow-pbs-card transition-all duration-300 hover:-translate-y-1 hover:shadow-pbs-card-hover">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-pbs-dourado/15 text-pbs-vinho">
                    <Icon
                      className="h-6 w-6 text-pbs-dourado"
                      aria-hidden="true"
                      strokeWidth={1.75}
                    />
                  </div>
                  <h3 className="mt-6 text-xl font-extrabold text-pbs-vinho">
                    {card.titulo}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-pbs-text-muted">
                    {card.descricao}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
