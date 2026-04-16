import { SectionTag } from "@/components/shared/SectionTag";
import { Reveal } from "@/components/shared/Reveal";

interface Marco {
  titulo: string;
  descricao: string;
}

const marcos: Marco[] = [
  {
    titulo: "Contato inicial",
    descricao: "Conversa sem compromisso para entender o caso.",
  },
  {
    titulo: "Contratação Fase 1",
    descricao: "Assinatura e envio dos documentos.",
  },
  {
    titulo: "Análise técnica",
    descricao: "Até 5 dias úteis para o parecer conjunto.",
  },
  {
    titulo: "Decisão informada",
    descricao: "Você decide se segue para a Fase 2.",
  },
  {
    titulo: "Petição e êxito",
    descricao: "Protocolo no eProc TRF4 e acompanhamento.",
  },
];

/**
 * Timeline vertical com linha bordô e marcos numerados em círculos dourados.
 */
export function Fluxo() {
  return (
    <section
      id="fluxo"
      aria-labelledby="fluxo-title"
      className="py-24 sm:py-32"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <Reveal>
            <SectionTag>Do primeiro contato à extinção</SectionTag>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="fluxo-title"
              className="text-balance text-3xl font-extrabold leading-tight text-pbs-vinho sm:text-4xl md:text-5xl"
            >
              Como o seu caso vai andar
            </h2>
          </Reveal>
        </div>

        <ol
          role="list"
          className="relative mx-auto mt-14 max-w-3xl border-l-2 border-pbs-vinho pl-8 sm:pl-12"
        >
          {marcos.map((marco, i) => (
            <Reveal
              key={marco.titulo}
              delay={0.08 * i}
              as="li"
              className="relative pb-10 last:pb-0"
            >
              {/* Marcador circular dourado */}
              <div
                aria-hidden="true"
                className="absolute -left-[43px] sm:-left-[57px] flex h-10 w-10 items-center justify-center rounded-full border-4 border-pbs-bg bg-pbs-dourado text-sm font-extrabold text-pbs-vinho-dark shadow-pbs-card"
              >
                {i + 1}
              </div>
              <div className="rounded-pbs border border-black/5 bg-pbs-surface p-6 shadow-pbs-card">
                <h3 className="text-lg font-extrabold text-pbs-vinho">
                  {marco.titulo}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-pbs-text-muted">
                  {marco.descricao}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
