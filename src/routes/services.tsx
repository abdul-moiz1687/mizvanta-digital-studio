import { createFileRoute } from "@tanstack/react-router";
import { MizvantaServicesPage, services } from "@/components/mizvanta/ServicesPage";
import { absoluteUrl, ORGANIZATION_ID, WEBSITE_ID } from "@/lib/seo";

const SERVICES_URL = absoluteUrl("/services");
const SERVICES_TITLE = "Digital Services | Mizvanta Tech";
const SERVICES_DESCRIPTION =
  "Explore website design and development, e-commerce, custom web applications, WordPress, and SEO services from Mizvanta Tech in Karachi.";
const SERVICES_IMAGE = absoluteUrl("/og-image.png");

export const Route = createFileRoute("/services")({
  staticData: { sitemap: true },
  component: MizvantaServicesPage,
  head: () => ({
    meta: [
      { title: SERVICES_TITLE },
      { name: "description", content: SERVICES_DESCRIPTION },
      { property: "og:title", content: SERVICES_TITLE },
      { property: "og:description", content: SERVICES_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SERVICES_URL },
      { property: "og:image", content: SERVICES_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Digital Services - Mizvanta Tech" },
      { property: "og:site_name", content: "Mizvanta Tech" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SERVICES_TITLE },
      { name: "twitter:description", content: SERVICES_DESCRIPTION },
      { name: "twitter:url", content: SERVICES_URL },
      { name: "twitter:image", content: SERVICES_IMAGE },
    ],
    links: [{ rel: "canonical", href: SERVICES_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${SERVICES_URL}#services`,
          url: SERVICES_URL,
          name: SERVICES_TITLE,
          description: SERVICES_DESCRIPTION,
          about: { "@id": ORGANIZATION_ID },
          isPartOf: { "@id": WEBSITE_ID },
          publisher: { "@id": ORGANIZATION_ID },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: services.map((service: { name: string; description: string }, index: number) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "Service",
                name: service.name,
                description: service.description,
                provider: { "@id": ORGANIZATION_ID },
                areaServed: {
                  "@type": "Country",
                  name: "Worldwide",
                },
              },
            })),
          },
        }),
      },
    ],
  }),
});
