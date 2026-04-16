"use client";

import { SectionTag } from "@/components/shared/SectionTag";
import { Reveal } from "@/components/shared/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface QA {
  q: string;
  a: string;
}

// Respostas pensadas em tom direto, em 2-4 frases, sem juridiquês.
const perguntas: QA[] = [
  {
    q: "Como vocês descobriram meu processo?",
    a: "Processos de execução fiscal federal são públicos no eProc do TRF4. Fazemos triagem técnica por região e por tempo de inatividade processual para identificar casos com indícios de prescrição intercorrente.",
  },
  {
    q: "Já tentei resolver antes e não deu certo. Vai ser diferente?",
    a: "Pode ser. Nossa abordagem é outra: juntamos análise jurídica e contábil no mesmo parecer. Se na sua tentativa anterior não houve cruzamento técnico entre ato processual e movimentação do crédito, vale uma nova leitura.",
  },
  {
    q: "E se a análise der negativa? Pago e não ganho nada?",
    a: "Você paga pelo parecer técnico — e recebe o parecer. Se não há caso, a gente fala com clareza, inclusive por escrito. O valor da Fase 1 é justamente para você saber a verdade sem compromisso de seguir.",
  },
  {
    q: "Por que pagar pela análise se outros advogados fazem de graça?",
    a: "Análise gratuita costuma vir amarrada a um contrato de êxito que só faz sentido se o caso for fácil. Cobramos pela Fase 1 porque o estudo é sério, leva dias e envolve dois profissionais. Assim o incentivo é olhar o seu caso com calma, não pescar casos fáceis.",
  },
  {
    q: "Já tenho advogado. Posso contratar mesmo assim?",
    a: "Pode. A Fase 1 é um parecer técnico que você pode levar ao seu advogado, usar como segunda opinião ou arquivar para referência. Se decidir nos contratar para a Fase 2, basta alinhar com quem já te atende.",
  },
  {
    q: "10% sobre o valor extinto é caro?",
    a: "Depende do valor da dívida. Como só cobramos em caso de extinção — e você não paga o principal nem honorários antecipados do êxito — o custo efetivo é percentual de algo que, antes, pesava 100% no seu passivo.",
  },
  {
    q: "Quanto tempo leva da contratação até a extinção?",
    a: "A Fase 1 leva até 5 dias úteis. A Fase 2 depende do juízo e de eventuais recursos — costuma ser de meses a alguns anos, com acompanhamento contínuo até o trânsito em julgado.",
  },
  {
    q: "Vocês atuam em outros estados além do Paraná?",
    a: "Nosso foco são execuções fiscais federais tramitando no TRF4 (PR, SC e RS), que é onde atuamos presencialmente. Para outras regiões, avaliamos caso a caso.",
  },
];

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-white py-24 sm:py-32"
    >
      <div className="container mx-auto max-w-4xl px-6">
        <div className="max-w-2xl">
          <Reveal>
            <SectionTag>Perguntas Frequentes</SectionTag>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="faq-title"
              className="text-balance text-3xl font-extrabold leading-tight text-pbs-vinho sm:text-4xl md:text-5xl"
            >
              Dúvidas comuns — respondidas com clareza
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="mt-12 w-full">
            {perguntas.map((p, i) => (
              <AccordionItem key={p.q} value={`item-${i}`}>
                <AccordionTrigger>{p.q}</AccordionTrigger>
                <AccordionContent>{p.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
