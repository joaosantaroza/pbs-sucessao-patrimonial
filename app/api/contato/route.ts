import { NextResponse } from "next/server";
import { contatoSchema } from "@/lib/validations/contato";

/**
 * Endpoint de contato — valida payload com Zod e registra no log do servidor.
 * Em produção: plugar SMTP, CRM ou webhook aqui.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contatoSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    // Mock — em produção, enviar por e-mail/webhook.
    console.log("[PBS contato API]", parsed.data);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_request" },
      { status: 400 }
    );
  }
}
