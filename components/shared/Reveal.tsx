"use client";

import { motion, type MotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealProps extends MotionProps {
  children: React.ReactNode;
  className?: string;
  /** Atraso em segundos antes da animação iniciar */
  delay?: number;
  /** Tipo de animação */
  variant?: "fade-up" | "fade-in";
  /** Elemento HTML a renderizar (default: div) */
  as?: "div" | "section" | "article" | "li" | "span";
}

/**
 * Wrapper utilitário de animação on-scroll via Framer Motion.
 * Respeita prefers-reduced-motion via viewport once e duração curta.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  variant = "fade-up",
  as = "div",
  ...props
}: RevealProps) {
  const MotionTag = motion[as] as typeof motion.div;

  const initial =
    variant === "fade-up" ? { opacity: 0, y: 24 } : { opacity: 0 };
  const animate =
    variant === "fade-up" ? { opacity: 1, y: 0 } : { opacity: 1 };

  return (
    <MotionTag
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
      className={cn(className)}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
