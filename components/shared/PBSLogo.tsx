import { cn } from "@/lib/utils";

interface PBSLogoProps {
  /** Variante de cor: "dark" para fundos claros, "light" para fundos vinho. */
  variant?: "dark" | "light";
  /** Se true, exibe apenas o monograma (quadrado) sem o texto ao lado. */
  onlyMonogram?: boolean;
  className?: string;
}

/**
 * Logo institucional PBS.
 * Monograma em quadrado vinho com letras douradas + wordmark opcional.
 */
export function PBSLogo({
  variant = "dark",
  onlyMonogram = false,
  className,
}: PBSLogoProps) {
  const textColor = variant === "dark" ? "text-pbs-vinho" : "text-white";
  const subColor =
    variant === "dark" ? "text-pbs-text-muted" : "text-white/70";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        aria-hidden="true"
        className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-pbs-vinho shadow-pbs-card"
      >
        <span className="text-base font-extrabold tracking-tight text-pbs-dourado">
          PBS
        </span>
      </div>
      {!onlyMonogram && (
        <div className="flex flex-col leading-tight">
          <span className={cn("text-base font-extrabold", textColor)}>
            PBS
          </span>
          <span
            className={cn(
              "text-[10px] font-semibold uppercase tracking-[0.18em]",
              subColor
            )}
          >
            Sucessão Patrimonial
          </span>
        </div>
      )}
    </div>
  );
}
