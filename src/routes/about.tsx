import { createFileRoute } from "@tanstack/react-router";
import { MizvantaAboutPage } from "@/components/mizvanta/AboutPage";
import { absoluteUrl, ORGANIZATION_ID, WEBSITE_ID } from "@/lib/seo";

const ABOUT_URL = absoluteUrl("/about");
const ABOUT_TITLE = "About Mizvanta Tech | Our Story & Founder";
const ABOUT_DESCRIPTION =
  "Discover Mizvanta Tech's story in Karachi, founded by Abdul Moiz, whose learning in web development, WordPress and SEO shapes the studio's practical digital solutions.";
const ABOUT_IMAGE = absoluteUrl("/og-image.png");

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
      { property: "og:image", content: ABOUT_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "About Mizvanta Tech - Our Story & Founder" },
      { property: "og:site_name", content: "Mizvanta Tech" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ABOUT_TITLE },
      { name: "twitter:description", content: ABOUT_DESCRIPTION },
      { name: "twitter:url", content: ABOUT_URL },
      { name: "twitter:image", content: ABOUT_IMAGE },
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
