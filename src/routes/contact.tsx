import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ContactPage } from "@/components/mizvanta/ContactPage";
import { projectInquiryTypes } from "@/lib/project-inquiry-schema";
import { absoluteUrl, ORGANIZATION_ID, WEBSITE_ID } from "@/lib/seo";

const CONTACT_URL = absoluteUrl("/contact");
const CONTACT_TITLE = "Contact Mizvanta Tech | Start a Project";
const CONTACT_DESCRIPTION =
  "Tell Mizvanta Tech about your next website, e-commerce or digital product project. Start a considered project conversation with our Karachi-based studio.";
const CONTACT_IMAGE = absoluteUrl("/og-image.png");

function ContactRoutePage() {
  const { service } = Route.useSearch();
  return <ContactPage {...(service ? { initialProjectType: service } : {})} />;
}

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ service: z.enum(projectInquiryTypes).optional() }),
  staticData: { sitemap: true },
  component: ContactRoutePage,
  head: () => ({
    meta: [
      { title: CONTACT_TITLE },
      { name: "description", content: CONTACT_DESCRIPTION },
      { property: "og:title", content: CONTACT_TITLE },
      { property: "og:description", content: CONTACT_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CONTACT_URL },
      { property: "og:image", content: CONTACT_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Contact Mizvanta Tech - Start a Project" },
      { property: "og:site_name", content: "Mizvanta Tech" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: CONTACT_TITLE },
      { name: "twitter:description", content: CONTACT_DESCRIPTION },
      { name: "twitter:url", content: CONTACT_URL },
      { name: "twitter:image", content: CONTACT_IMAGE },
    ],
    links: [{ rel: "canonical", href: CONTACT_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${CONTACT_URL}#contact`,
          url: CONTACT_URL,
          name: CONTACT_TITLE,
          description: CONTACT_DESCRIPTION,
          isPartOf: { "@id": WEBSITE_ID },
          publisher: { "@id": ORGANIZATION_ID },
        }),
      },
    ],
  }),
});
