import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Obrigado from "./pages/Obrigado";
import ScrollToTop from "./components/shared/ScrollToTop";
import SchemaOrg from "./components/shared/SchemaOrg";

/**
 * Roteamento principal da aplicação.
 * Site institucional one-page + página de agradecimento pós-submit.
 */
export default function App() {
  return (
    <>
      <ScrollToTop />
      <SchemaOrg />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/obrigado" element={<Obrigado />} />
      </Routes>
    </>
  );
}
