import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        "flex h-12 w-full rounded-lg border border-black/10 bg-white px-4 py-2 text-base text-pbs-text transition-colors",
        "placeholder:text-pbs-text-muted/60",
        "focus:border-pbs-dourado focus:outline-none focus:ring-2 focus:ring-pbs-dourado/30",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
