import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        // Paleta institucional PBS
        pbs: {
          vinho: "var(--pbs-vinho)",
          "vinho-dark": "var(--pbs-vinho-dark)",
          dourado: "var(--pbs-dourado)",
          "dourado-claro": "var(--pbs-dourado-claro)",
          "dourado-alt": "var(--pbs-dourado-alt)",
          bg: "var(--pbs-bg)",
          surface: "var(--pbs-surface)",
          text: "var(--pbs-text)",
          "text-muted": "var(--pbs-text-muted)",
        },
        fabio: {
          bg: "var(--fabio-bg)",
          text: "var(--fabio-text)",
        },
        joao: {
          bg: "var(--joao-bg)",
          text: "var(--joao-text)",
        },
        maykon: {
          bg: "var(--maykon-bg)",
          text: "var(--maykon-text)",
        },
        background: "var(--pbs-bg)",
        foreground: "var(--pbs-text)",
        border: "hsl(0 0% 90%)",
        input: "hsl(0 0% 90%)",
        ring: "var(--pbs-dourado)",
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        pbs: "14px",
      },
      boxShadow: {
        "pbs-card": "0 4px 24px -8px rgba(107, 18, 50, 0.10)",
        "pbs-card-hover": "0 12px 36px -12px rgba(107, 18, 50, 0.20)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.6s ease-out",
        "slide-up": "slide-up 0.6s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
