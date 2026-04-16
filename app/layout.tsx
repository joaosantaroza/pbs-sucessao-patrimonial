import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.pbssucessaopatrimonial.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "PBS Sucessão Patrimonial — Extinção Judicial de Dívidas Fiscais Prescritas",
    template: "%s · PBS Sucessão Patrimonial",
  },
  description:
    "Análise jurídica e contábil para identificar prescrição intercorrente em execuções fiscais federais. Tapejara/PR. OAB/PR 81.381.",
  keywords: [
    "prescrição intercorrente",
    "execução fiscal",
    "dívida federal",
    "eProc TRF4",
    "LEF art. 40",
    "Súmula 314 STJ",
    "PBS Sucessão Patrimonial",
    "Tapejara PR",
  ],
  authors: [{ name: "PBS Sucessão Patrimonial" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "PBS Sucessão Patrimonial",
    title:
      "PBS Sucessão Patrimonial — Extinção Judicial de Dívidas Fiscais Prescritas",
    description:
      "Análise jurídica e contábil para identificar prescrição intercorrente em execuções fiscais federais. Tapejara/PR. OAB/PR 81.381.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PBS Sucessão Patrimonial",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "PBS Sucessão Patrimonial — Extinção Judicial de Dívidas Fiscais Prescritas",
    description:
      "Análise jurídica e contábil para identificar prescrição intercorrente em execuções fiscais federais.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#6B1232",
  width: "device-width",
  initialScale: 1,
};

/**
 * JSON-LD LegalService para SEO estruturado.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "PBS Sucessão Patrimonial",
  url: SITE_URL,
  description:
    "Análise jurídica e contábil para identificar e extinguir judicialmente dívidas fiscais federais prescritas.",
  areaServed: { "@type": "Country", name: "Brasil" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Maranhão, 514 Sala A",
    addressLocality: "Tapejara",
    addressRegion: "PR",
    addressCountry: "BR",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "18:00",
  },
  telephone: process.env.NEXT_PUBLIC_WHATSAPP
    ? `+${process.env.NEXT_PUBLIC_WHATSAPP}`
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={montserrat.variable}>
      <body className="min-h-screen bg-pbs-bg text-pbs-text antialiased">
        {children}
        <Script
          id="ld-legal-service"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
