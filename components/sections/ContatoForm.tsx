"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import {
  contatoSchema,
  type ContatoFormData,
} from "@/lib/validations/contato";
import { formatPhone, formatCNPJ, cn } from "@/lib/utils";
import { SectionTag } from "@/components/shared/SectionTag";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

/**
 * Monta a URL wa.me com mensagem pré-preenchida.
 */
function buildWhatsappUrl(data: ContatoFormData, numero: string) {
  const linhas = [
    "Olá, gostaria de falar sobre um possível caso de prescrição intercorrente.",
    "",
    `Nome: ${data.nome}`,
    data.empresa ? `Empresa: ${data.empresa}` : null,
    data.cnpj ? `CNPJ: ${data.cnpj}` : null,
    data.processo ? `Processo: ${data.processo}` : null,
    data.mensagem ? `Mensagem: ${data.mensagem}` : null,
  ].filter(Boolean);
  const text = encodeURIComponent(linhas.join("\n"));
  return `https://wa.me/${numero}?text=${text}`;
}

/**
 * Seção de CTA final + formulário com validação Zod.
 */
export function ContatoForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ContatoFormData>({
    resolver: zodResolver(contatoSchema),
    defaultValues: {
      nome: "",
      whatsapp: "",
      email: "",
      empresa: "",
      cnpj: "",
      processo: "",
      mensagem: "",
      consentimento: undefined as unknown as true,
    },
  });

  const onSubmit = async (data: ContatoFormData) => {
    setSubmitting(true);
    // Mock do envio — em produção, substituir por fetch para /api/contato.
    console.log("[PBS] contato recebido:", data);

    const numero = process.env.NEXT_PUBLIC_WHATSAPP || "5544999999999";
    const url = buildWhatsappUrl(data, numero);
    // Abre WhatsApp em nova aba como fallback conversacional.
    window.open(url, "_blank", "noopener,noreferrer");

    router.push("/obrigado");
  };

  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="py-24 sm:py-32"
    >
      <div className="container mx-auto max-w-3xl px-6">
        <div className="text-center">
          <Reveal>
            <SectionTag className="justify-center">Próximo Passo</SectionTag>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="contato-title"
              className="text-balance text-3xl font-extrabold leading-tight text-pbs-vinho sm:text-4xl md:text-5xl"
            >
              Vamos olhar o seu caso juntos.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-pbs-text-muted">
              Sem pressão, sem urgência artificial. Se não for o caso, a gente
              fala com clareza.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-12 rounded-pbs border border-black/5 bg-pbs-surface p-8 shadow-pbs-card sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="nome">
                  Nome completo <span className="text-pbs-vinho">*</span>
                </Label>
                <Input
                  id="nome"
                  autoComplete="name"
                  aria-invalid={!!errors.nome}
                  className={cn("mt-2", errors.nome && "border-pbs-vinho")}
                  {...register("nome")}
                />
                {errors.nome && (
                  <p className="mt-1.5 text-sm text-pbs-vinho">
                    {errors.nome.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="whatsapp">
                  WhatsApp <span className="text-pbs-vinho">*</span>
                </Label>
                <Input
                  id="whatsapp"
                  type="tel"
                  autoComplete="tel-national"
                  placeholder="(44) 99999-9999"
                  aria-invalid={!!errors.whatsapp}
                  className={cn(
                    "mt-2",
                    errors.whatsapp && "border-pbs-vinho"
                  )}
                  {...register("whatsapp", {
                    onChange: (e) => {
                      setValue("whatsapp", formatPhone(e.target.value));
                    },
                  })}
                />
                {errors.whatsapp && (
                  <p className="mt-1.5 text-sm text-pbs-vinho">
                    {errors.whatsapp.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  className={cn("mt-2", errors.email && "border-pbs-vinho")}
                  {...register("email")}
                />
                {errors.email && (
                  <p className="mt-1.5 text-sm text-pbs-vinho">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="empresa">Razão social da empresa</Label>
                <Input
                  id="empresa"
                  autoComplete="organization"
                  className="mt-2"
                  {...register("empresa")}
                />
              </div>

              <div>
                <Label htmlFor="cnpj">CNPJ</Label>
                <Input
                  id="cnpj"
                  placeholder="00.000.000/0000-00"
                  className="mt-2"
                  {...register("cnpj", {
                    onChange: (e) => {
                      setValue("cnpj", formatCNPJ(e.target.value));
                    },
                  })}
                />
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="processo">Número do processo (se souber)</Label>
                <Input id="processo" className="mt-2" {...register("processo")} />
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="mensagem">Mensagem</Label>
                <Textarea
                  id="mensagem"
                  className="mt-2"
                  rows={4}
                  {...register("mensagem")}
                />
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3">
              <Checkbox
                id="consentimento"
                onCheckedChange={(checked) =>
                  setValue("consentimento", checked === true ? true : (false as unknown as true), {
                    shouldValidate: true,
                  })
                }
                aria-invalid={!!errors.consentimento}
              />
              <label
                htmlFor="consentimento"
                className="text-sm leading-relaxed text-pbs-text-muted"
              >
                Concordo em compartilhar meus dados com a equipe PBS para análise
                do meu caso, conforme a LGPD.{" "}
                <span className="text-pbs-vinho">*</span>
              </label>
            </div>
            {errors.consentimento && (
              <p className="mt-1.5 text-sm text-pbs-vinho">
                {errors.consentimento.message as string}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={submitting}
              className="mt-8 w-full"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {submitting ? "Enviando..." : "Enviar para a equipe PBS"}
            </Button>

            <p className="mt-4 text-center text-xs text-pbs-text-muted">
              Seus dados são usados apenas para análise do caso e não são
              compartilhados com terceiros.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
