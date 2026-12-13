import { createFileRoute } from "@tanstack/react-router";
import { MizvantaAboutPage } from "@/components/mizvanta/AboutPage";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  component: MizvantaAboutPage,
  head: () => ({
    meta: [
      { title: "About Mizvanta Tech | Digital Solutions Studio" },
      {
        name: "description",
        content:
          "Meet Mizvanta Tech, a digital solutions studio founded by Abdul Moiz in Karachi, focused on purposeful design, development and search visibility.",
      },
      { property: "og:title", content: "About Mizvanta Tech | Digital Solutions Studio" },
      {
        property: "og:description",
        content:
          "Meet Mizvanta Tech, a digital solutions studio founded by Abdul Moiz in Karachi.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mizvanta-digital-studio.lovable.app/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://mizvanta-digital-studio.lovable.app/about",
      },
    ],
  }),
});
