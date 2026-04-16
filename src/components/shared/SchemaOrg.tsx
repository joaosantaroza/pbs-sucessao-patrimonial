import { Helmet } from "react-helmet-async";

/**
 * JSON-LD schema.org tipo LegalService — SEO estruturado.
 * Injetado no <head> globalmente.
 */
export default function SchemaOrg() {
  const siteUrl =
    import.meta.env.VITE_SITE_URL ||
    "https://www.pbssucessaopatrimonial.com.br";
  const whatsapp = import.meta.env.VITE_WHATSAPP;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "PBS Sucessão Patrimonial",
    url: siteUrl,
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
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
      opens: "08:00",
      closes: "18:00",
    },
    ...(whatsapp ? { telephone: `+${whatsapp}` } : {}),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
}
