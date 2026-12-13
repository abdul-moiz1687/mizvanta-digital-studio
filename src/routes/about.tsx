import { createFileRoute } from "@tanstack/react-router";
import { MizvantaAboutPage } from "@/components/mizvanta/AboutPage";

const ABOUT_URL = "https://mizvanta-digital-studio.lovable.app/about";
const ORGANIZATION_ID = "https://mizvanta-digital-studio.lovable.app/#organization";
const WEBSITE_ID = "https://mizvanta-digital-studio.lovable.app/#website";
const ABOUT_TITLE = "About Mizvanta Tech | Our Story & Founder";
const ABOUT_DESCRIPTION =
  "Discover Mizvanta Tech's story in Karachi, founded by Abdul Moiz, whose learning in web development, WordPress and SEO shapes the studio's practical digital solutions.";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  component: MizvantaAboutPage,
  head: () => ({
    meta: [
      { title: ABOUT_TITLE },
      { name: "description", content: ABOUT_DESCRIPTION },
      { property: "og:title", content: ABOUT_TITLE },
      { property: "og:description", content: ABOUT_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: ABOUT_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ABOUT_TITLE },
      { name: "twitter:description", content: ABOUT_DESCRIPTION },
      { name: "twitter:url", content: ABOUT_URL },
    ],
    links: [{ rel: "canonical", href: ABOUT_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${ABOUT_URL}#about`,
          url: ABOUT_URL,
          name: ABOUT_TITLE,
          description: ABOUT_DESCRIPTION,
          about: { "@id": ORGANIZATION_ID },
          mainEntity: { "@id": ORGANIZATION_ID },
          isPartOf: { "@id": WEBSITE_ID },
          publisher: { "@id": ORGANIZATION_ID },
        }),
      },
    ],
  }),
});
