import { SectionTag } from "@/components/shared/SectionTag";
import { MemberAvatar } from "@/components/shared/MemberAvatar";
import { Reveal } from "@/components/shared/Reveal";

interface Membro {
  nome: string;
  registro: string;
  atribuicao: string;
  especialidade: string;
  iniciais: string;
  color: "joao" | "maykon" | "fabio";
}

const membros: Membro[] = [
  {
    nome: "Dr. João Santaroza",
    registro: "OAB/PR 81.381",
    atribuicao: "Análise jurídica e protocolo no eProc TRF4",
    especialidade:
      "Especialista em execução fiscal e prescrição tributária",
    iniciais: "JS",
    color: "joao",
  },
  {
    nome: "Maykon Douglas Passoni",
    registro: "CRC 075478/O-9",
    atribuicao: "Análise contábil da origem dos débitos",
    especialidade:
      "Cruza dados processuais com escrituração contábil",
    iniciais: "MP",
    color: "maykon",
  },
  {
    nome: "Fábio Junior Freitas",
    registro: "Consultor PBS",
    atribuicao: "Prospecção e relacionamento",
    especialidade: "Primeiro ponto de contato com o cliente",
    iniciais: "FF",
    color: "fabio",
  },
];

/**
 * Equipe — três cards verticais apresentando os especialistas.
 */
export function Equipe() {
  return (
    <section
      id="equipe"
      aria-labelledby="equipe-title"
      className="bg-white py-24 sm:py-32"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <Reveal>
            <SectionTag>Quem atua no seu caso</SectionTag>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="equipe-title"
              className="text-balance text-3xl font-extrabold leading-tight text-pbs-vinho sm:text-4xl md:text-5xl"
            >
              Especialistas em prescrição fiscal — não generalistas.
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {membros.map((m, i) => (
            <Reveal key={m.nome} delay={0.1 + i * 0.08}>
              <article className="flex h-full flex-col items-center rounded-pbs border border-black/5 bg-pbs-bg p-8 text-center shadow-pbs-card transition-all hover:shadow-pbs-card-hover">
                <MemberAvatar iniciais={m.iniciais} color={m.color} size="lg" />
                <h3 className="mt-6 text-xl font-extrabold text-pbs-vinho">
                  {m.nome}
                </h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-pbs-dourado">
                  {m.registro}
                </p>
                <p className="mt-5 text-sm font-semibold text-pbs-text">
                  {m.atribuicao}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-pbs-text-muted">
                  {m.especialidade}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
