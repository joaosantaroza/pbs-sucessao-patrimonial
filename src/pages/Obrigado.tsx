import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PBSLogo } from "@/components/shared/PBSLogo";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";

/**
 * Página exibida após envio do formulário de contato.
 * Não é indexada pelos buscadores.
 */
export default function Obrigado() {
  return (
    <>
      <Helmet>
        <title>Recebemos sua mensagem · PBS Sucessão Patrimonial</title>
        <meta
          name="description"
          content="Sua mensagem foi recebida pela equipe PBS Sucessão Patrimonial. Em breve entraremos em contato."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <Header />
      <main className="flex min-h-screen items-center bg-pbs-bg pt-24">
        <div className="container mx-auto max-w-2xl px-6 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-pbs-dourado/20">
            <CheckCircle2
              className="h-8 w-8 text-pbs-vinho"
              aria-hidden="true"
            />
          </div>

          <h1 className="mt-8 text-4xl font-extrabold text-pbs-vinho sm:text-5xl">
            Mensagem recebida.
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-pbs-text-muted">
            Obrigado pelo contato. Um membro da equipe PBS vai analisar as
            informações e retornar em breve pelo WhatsApp ou e-mail informado.
          </p>

          <p className="mx-auto mt-3 max-w-xl text-sm text-pbs-text-muted">
            Se preferir, a conversa no WhatsApp já foi iniciada em uma nova aba
            — é só continuar por lá.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button asChild variant="primary" size="lg">
              <Link to="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Voltar para a página inicial
              </Link>
            </Button>
          </div>

          <div className="mt-16 flex items-center justify-center">
            <PBSLogo />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
