import { createFileRoute } from "@tanstack/react-router";
import { MizvantaHomePage } from "@/components/mizvanta/HomePage";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  component: MizvantaHomePage,
  head: () => ({
    meta: [
      { title: "Mizvanta Tech | Websites, E-commerce, Apps & SEO" },
      {
        name: "description",
        content:
          "Mizvanta Tech delivers website design and development, e-commerce solutions, custom web applications, WordPress development and SEO services for businesses in Pakistan and worldwide.",
      },
      {
        name: "keywords",
        content:
          "Website Design & Development, E-commerce Development, Custom Web Applications, WordPress Development, SEO & Search Visibility",
      },
      {
        property: "og:title",
        content: "Mizvanta Tech | Websites, E-commerce, Apps & SEO",
      },
      {
        property: "og:description",
        content:
          "Mizvanta Tech delivers website design and development, e-commerce solutions, custom web applications, WordPress development and SEO services for businesses in Pakistan and worldwide.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mizvanta-digital-studio.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Mizvanta Tech | Websites, E-commerce, Apps & SEO" },
      {
        name: "twitter:description",
        content:
          "Mizvanta Tech delivers website design and development, e-commerce solutions, custom web applications, WordPress development and SEO services for businesses in Pakistan and worldwide.",
      },
      { name: "twitter:url", content: "https://mizvanta-digital-studio.lovable.app/" },
    ],
    links: [
      { rel: "canonical", href: "https://mizvanta-digital-studio.lovable.app/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfessionalService",
              "@id": "https://mizvanta-digital-studio.lovable.app/#organization",
              name: "Mizvanta Tech",
              url: "https://mizvanta-digital-studio.lovable.app/",
              description:
                "A creative technology studio building websites, e-commerce experiences, and digital products for businesses in Pakistan and worldwide.",
              slogan: "Digital experiences, built with purpose.",
              telephone: "+923170315120",
              email: "mizvantatech@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Karachi",
                addressCountry: "PK",
              },
              areaServed: ["Pakistan", "Worldwide"],
              founder: {
                "@type": "Person",
                name: "Abdul Moiz",
                jobTitle: "Founder & CEO",
                url: "https://abdulmoizdev.vercel.app/",
                sameAs: [
                  "https://www.linkedin.com/in/abdul-moiz-5108b3391/",
                  "https://github.com/abdul-moiz1687",
                  "https://abdulmoizdev.vercel.app/",
                ],
              },
              sameAs: [
                "https://www.linkedin.com/company/mizvanta-tech/",
                "https://www.instagram.com/mizvanta_tech/",
                "https://www.facebook.com/profile.php?id=61596916565410",
                "https://x.com/mizvanta_tech",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Digital studio services",
                itemListElement: [
                  "Website Design & Development",
                  "E-commerce Development",
                  "Custom Web Applications",
                  "WordPress Development",
                  "SEO & Search Visibility",
                ].map((name) => ({ "@type": "Service", name })),
              },
            },
            {
              "@type": "WebSite",
              "@id": "https://mizvanta-digital-studio.lovable.app/#website",
              name: "Mizvanta Tech",
              url: "https://mizvanta-digital-studio.lovable.app/",
              publisher: {
                "@id": "https://mizvanta-digital-studio.lovable.app/#organization",
              },
            },
          ],
        }),
      },
    ],
  }),
});
