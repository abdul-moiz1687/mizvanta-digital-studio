import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ContactPage } from "@/components/mizvanta/ContactPage";
import { projectInquiryTypes } from "@/lib/project-inquiry-schema";

const CONTACT_URL = "https://mizvanta-digital-studio.lovable.app/contact";
const CONTACT_TITLE = "Contact Mizvanta Tech | Start a Project";
const CONTACT_DESCRIPTION =
  "Tell Mizvanta Tech about your next website, e-commerce or digital product project. Start a considered project conversation with our Karachi-based studio.";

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
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: CONTACT_TITLE },
      { name: "twitter:description", content: CONTACT_DESCRIPTION },
      { name: "twitter:url", content: CONTACT_URL },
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
          isPartOf: { "@id": "https://mizvanta-digital-studio.lovable.app/#website" },
          publisher: { "@id": "https://mizvanta-digital-studio.lovable.app/#organization" },
        }),
      },
    ],
  }),
});
