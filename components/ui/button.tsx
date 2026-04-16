"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Variantes visuais alinhadas à identidade PBS (vinho + dourado).
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Dourado sólido — CTA primário
        primary:
          "bg-pbs-dourado text-pbs-vinho-dark hover:bg-pbs-dourado-claro shadow-pbs-card hover:shadow-pbs-card-hover",
        // Outline branco sobre fundo escuro
        outline:
          "border border-white/60 text-white hover:bg-white/10 backdrop-blur",
        // Vinho sólido
        vinho:
          "bg-pbs-vinho text-white hover:bg-pbs-vinho-dark shadow-pbs-card",
        // Ghost neutro
        ghost:
          "text-pbs-vinho hover:bg-pbs-vinho/5",
      },
      size: {
        sm: "h-10 px-5 text-sm",
        md: "h-12 px-7 text-sm",
        lg: "h-14 px-9 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
