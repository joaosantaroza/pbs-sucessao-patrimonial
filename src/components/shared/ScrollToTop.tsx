import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Ao trocar de rota, sobe a página para o topo.
 * Evita manter o scroll da página anterior após navegação interna.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Pula o comportamento se a URL tiver âncora (a âncora lida com o scroll)
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}
