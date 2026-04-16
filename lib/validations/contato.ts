import { z } from "zod";

/**
 * Schema de validação do formulário de contato.
 * Nome, WhatsApp e consentimento LGPD são obrigatórios.
 */
export const contatoSchema = z.object({
  nome: z
    .string()
    .min(3, "Informe seu nome completo")
    .max(120, "Nome muito longo"),
  whatsapp: z
    .string()
    .min(14, "Informe um WhatsApp válido com DDD")
    .max(16),
  email: z
    .string()
    .email("E-mail inválido")
    .optional()
    .or(z.literal("")),
  empresa: z.string().max(200).optional().or(z.literal("")),
  cnpj: z.string().max(18).optional().or(z.literal("")),
  processo: z.string().max(50).optional().or(z.literal("")),
  mensagem: z.string().max(2000).optional().or(z.literal("")),
  consentimento: z.literal(true, {
    errorMap: () => ({
      message: "Você precisa concordar com o tratamento dos dados",
    }),
  }),
});

export type ContatoFormData = z.infer<typeof contatoSchema>;
