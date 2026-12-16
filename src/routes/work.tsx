import { createFileRoute } from "@tanstack/react-router";
import { MizvantaWorkPage } from "@/components/mizvanta/WorkPage";
import { workProjects } from "@/lib/work-projects";
import { absoluteUrl, ORGANIZATION_ID, SITE_URL, WEBSITE_ID } from "@/lib/seo";

const WORK_URL = absoluteUrl("/work");
const WORK_TITLE = "Selected Work | Mizvanta Tech";
const WORK_DESCRIPTION =
  "Explore selected work from Mizvanta Tech: Firebite, Shop.Co, Applio, TimeNest and VOIDØ — live commerce, product and hospitality experiences built by the studio.";
const WORK_IMAGE = absoluteUrl("/og-image.png");

export const Route = createFileRoute("/work")({
  staticData: { sitemap: true },
  component: MizvantaWorkPage,
  head: () => ({
    meta: [
      { title: WORK_TITLE },
      { name: "description", content: WORK_DESCRIPTION },
      { property: "og:title", content: WORK_TITLE },
      { property: "og:description", content: WORK_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: WORK_URL },
      { property: "og:image", content: WORK_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Selected Work - Mizvanta Tech" },
      { property: "og:site_name", content: "Mizvanta Tech" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: WORK_TITLE },
      { name: "twitter:description", content: WORK_DESCRIPTION },
      { name: "twitter:url", content: WORK_URL },
      { name: "twitter:image", content: WORK_IMAGE },
    ],
    links: [{ rel: "canonical", href: WORK_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${WORK_URL}#work`,
          url: WORK_URL,
          name: WORK_TITLE,
          description: WORK_DESCRIPTION,
          about: { "@id": ORGANIZATION_ID },
          isPartOf: { "@id": WEBSITE_ID },
          publisher: { "@id": ORGANIZATION_ID },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: workProjects.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "CreativeWork",
                name: project.name,
                description: project.description,
                url: project.href,
                image: new URL(project.image, SITE_URL).href,
              },
            })),
          },
        }),
      },
    ],
  }),
});
