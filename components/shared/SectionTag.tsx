import { cn } from "@/lib/utils";

interface SectionTagProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Tag dourada em caixa alta exibida acima de cada título de seção.
 * Padrão visual institucional PBS.
 */
export function SectionTag({ children, className }: SectionTagProps) {
  return (
    <div
      className={cn(
        "mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-pbs-dourado",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="h-px w-8 bg-pbs-dourado"
      />
      {children}
    </div>
  );
}
