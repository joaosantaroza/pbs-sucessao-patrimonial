"use client";

import { Button, type ButtonProps } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CTAButtonProps extends ButtonProps {
  /** Se true, adiciona ícone de seta à direita */
  withArrow?: boolean;
  /** Alvo de scroll suave (ex: "#contato") */
  href?: string;
}

/**
 * Botão CTA institucional com comportamento de scroll suave para âncoras internas.
 * Mantém o estilo dos botões do shadcn mas centraliza a lógica de ancoragem.
 */
export function CTAButton({
  withArrow = false,
  href,
  children,
  onClick,
  className,
  ...props
}: CTAButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (href && href.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    onClick?.(e);
  };

  return (
    <Button onClick={handleClick} className={cn(className)} {...props}>
      {children}
      {withArrow && (
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      )}
    </Button>
  );
}
