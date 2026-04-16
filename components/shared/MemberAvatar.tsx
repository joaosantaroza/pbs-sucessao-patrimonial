import { cn } from "@/lib/utils";

interface MemberAvatarProps {
  iniciais: string;
  /** Tipo de paleta (um dos membros) */
  color: "joao" | "maykon" | "fabio";
  size?: "md" | "lg";
  className?: string;
}

const colorMap = {
  joao: "bg-joao-bg text-joao-text",
  maykon: "bg-maykon-bg text-maykon-text",
  fabio: "bg-fabio-bg text-fabio-text",
};

/**
 * Avatar circular com iniciais — substitui a foto com composição tipográfica.
 * A cor de fundo e texto seguem a paleta do membro.
 */
export function MemberAvatar({
  iniciais,
  color,
  size = "lg",
  className,
}: MemberAvatarProps) {
  const sizeClasses = size === "lg" ? "h-28 w-28 text-4xl" : "h-16 w-16 text-lg";
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex items-center justify-center rounded-full font-extrabold tracking-tight",
        sizeClasses,
        colorMap[color],
        className
      )}
    >
      {iniciais}
    </div>
  );
}
