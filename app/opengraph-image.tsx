import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "PBS Sucessão Patrimonial";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Gera a imagem Open Graph dinamicamente — mantém identidade vinho/dourado
 * sem depender de um arquivo estático.
 */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "linear-gradient(135deg, #6B1232 0%, #521220 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              background: "#6B1232",
              border: "2px solid #C9956A",
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#C9956A",
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            PBS
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: "white" }}>
              PBS
            </div>
            <div
              style={{
                fontSize: 14,
                color: "#C9956A",
                textTransform: "uppercase",
                letterSpacing: 3,
              }}
            >
              Sucessão Patrimonial
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 16,
              color: "#D4A96A",
              textTransform: "uppercase",
              letterSpacing: 4,
              fontWeight: 700,
            }}
          >
            Prescrição Intercorrente · Dívidas Fiscais Federais
          </div>
          <div
            style={{
              fontSize: 60,
              lineHeight: 1.1,
              fontWeight: 800,
              color: "white",
              maxWidth: "90%",
            }}
          >
            Sua execução fiscal pode estar prescrita há anos — e ninguém te
            avisou.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "rgba(255,255,255,0.7)",
            fontSize: 18,
          }}
        >
          <div>OAB/PR 81.381 · CRC 075478/O-9 · Tapejara/PR</div>
          <div style={{ color: "#C9956A" }}>
            pbssucessaopatrimonial.com.br
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
