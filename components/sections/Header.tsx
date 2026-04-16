"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { PBSLogo } from "@/components/shared/PBSLogo";
import { CTAButton } from "@/components/shared/CTAButton";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

// Itens do menu — apontam para âncoras das seções do one-page.
const navItems = [
  { label: "Como Funciona", href: "#problema" },
  { label: "Fases", href: "#fases" },
  { label: "Equipe", href: "#equipe" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

/**
 * Cabeçalho fixo institucional.
 * Torna-se translúcido com blur ao rolar a página.
 * Menu mobile em Sheet lateral abaixo de md.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnchor = (href: string) => {
    setOpen(false);
    if (href.startsWith("#")) {
      setTimeout(() => {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-pbs-bg/85 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.05)]"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-6">
        <a
          href="#topo"
          aria-label="Ir para o início — PBS Sucessão Patrimonial"
          className="rounded-lg"
        >
          <PBSLogo />
        </a>

        {/* Menu desktop */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-8 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-pbs-text transition-colors hover:text-pbs-vinho"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <CTAButton href="#contato" variant="primary" size="sm">
            Falar com a equipe
          </CTAButton>
        </div>

        {/* Menu mobile */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label="Abrir menu de navegação"
            className="flex h-11 w-11 items-center justify-center rounded-lg bg-pbs-vinho/5 text-pbs-vinho md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </SheetTrigger>
          <SheetContent>
            <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
            <div className="mt-2 mb-8">
              <PBSLogo />
            </div>
            <nav aria-label="Navegação principal mobile">
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <SheetClose asChild>
                      <button
                        type="button"
                        onClick={() => handleAnchor(item.href)}
                        className="block w-full rounded-lg px-3 py-3 text-left text-base font-semibold text-pbs-text hover:bg-pbs-vinho/5 hover:text-pbs-vinho"
                      >
                        {item.label}
                      </button>
                    </SheetClose>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-8">
              <SheetClose asChild>
                <CTAButton
                  href="#contato"
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => handleAnchor("#contato")}
                >
                  Falar com a equipe
                </CTAButton>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
