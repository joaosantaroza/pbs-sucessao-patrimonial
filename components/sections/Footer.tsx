import { Mail, MapPin, MessageCircle } from "lucide-react";
import { PBSLogo } from "@/components/shared/PBSLogo";

/**
 * Rodapé institucional em fundo vinho escuro.
 * Contém contato, equipe, endereço e disclaimer OAB (Prov. 205/2021).
 */
export function Footer() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP || "5544999999999";
  const email =
    process.env.NEXT_PUBLIC_EMAIL ||
    "joaosantarozassessoriajuridica@gmail.com";
  const whatsappDisplay = whatsapp.replace(
    /^(\d{2})(\d{2})(\d{5})(\d{4})$/,
    "+$1 ($2) $3-$4"
  );

  return (
    <footer className="bg-pbs-vinho-dark text-white/90">
      <div className="container mx-auto px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Coluna 1 — Institucional */}
          <div>
            <PBSLogo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              Sociedade de advogado e contador dedicada a identificar e extinguir
              judicialmente dívidas fiscais federais prescritas, com rigor técnico
              e clareza na comunicação.
            </p>
          </div>

          {/* Coluna 2 — Contato */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-pbs-dourado">
              Contato
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-pbs-dourado"
                  aria-hidden="true"
                />
                <span className="text-white/80">
                  Rua Maranhão, 514 Sala A
                  <br />
                  Tapejara — PR
                </span>
              </li>
              <li>
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/80 transition-colors hover:text-pbs-dourado"
                  aria-label="Falar no WhatsApp"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-pbs-dourado"
                    aria-hidden="true"
                  />
                  <span>{whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="flex items-start gap-3 text-white/80 transition-colors hover:text-pbs-dourado"
                  aria-label="Enviar e-mail"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-pbs-dourado"
                    aria-hidden="true"
                  />
                  <span className="break-all">{email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 3 — Equipe */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-pbs-dourado">
              Equipe
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <span className="block font-semibold text-white">
                  Dr. João Santaroza
                </span>
                <span className="text-white/60">OAB/PR 81.381</span>
              </li>
              <li>
                <span className="block font-semibold text-white">
                  Maykon Douglas Passoni
                </span>
                <span className="text-white/60">CRC 075478/O-9</span>
              </li>
              <li>
                <span className="block font-semibold text-white">
                  Fábio Junior Freitas
                </span>
                <span className="text-white/60">Consultor PBS</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pbs-divider-gold my-10" aria-hidden="true" />

        <div className="flex flex-col gap-4 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 PBS Sucessão Patrimonial · Rua Maranhão, 514 Sala A —
            Tapejara/PR ·{" "}
            <a
              href="https://www.pbssucessaopatrimonial.com.br"
              className="hover:text-pbs-dourado"
            >
              www.pbssucessaopatrimonial.com.br
            </a>
          </p>
        </div>

        <p className="mt-5 max-w-3xl text-xs italic leading-relaxed text-white/50">
          Material informativo de caráter institucional. Não constitui captação
          de causa nem oferta de serviços jurídicos, em conformidade com o
          Provimento 205/2021 do CFOAB.
        </p>
      </div>
    </footer>
  );
}
