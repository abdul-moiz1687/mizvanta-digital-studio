import { createFileRoute } from "@tanstack/react-router";
import { MizvantaServicesPage } from "@/components/mizvanta/ServicesPage";

const SERVICES_URL = "https://mizvanta-digital-studio.lovable.app/services";
const SERVICES_TITLE = "Digital Services | Mizvanta Tech";
const SERVICES_DESCRIPTION =
  "Explore website design and development, e-commerce, custom web applications, WordPress, and SEO services from Mizvanta Tech in Karachi.";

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
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SERVICES_TITLE },
      { name: "twitter:description", content: SERVICES_DESCRIPTION },
      { name: "twitter:url", content: SERVICES_URL },
    ],
    links: [{ rel: "canonical", href: SERVICES_URL }],
  }),
});
