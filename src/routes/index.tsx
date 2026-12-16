import { createFileRoute } from "@tanstack/react-router";
import { MizvantaHomePage } from "@/components/mizvanta/HomePage";
import { absoluteUrl, ORGANIZATION_ID, SITE_URL, WEBSITE_ID } from "@/lib/seo";

const HOME_URL = absoluteUrl("/");
const HOME_TITLE = "Mizvanta Tech | Websites, E-commerce, Apps & SEO";
const HOME_DESCRIPTION =
  "Mizvanta Tech delivers website design and development, e-commerce solutions, custom web applications, WordPress development and SEO services for businesses in Pakistan and worldwide.";
const HOME_IMAGE = absoluteUrl("/og-image.png");

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  component: MizvantaHomePage,
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      {
        name: "description",
        content: HOME_DESCRIPTION,
      },
      {
        name: "keywords",
        content:
          "Website Design & Development, E-commerce Development, Custom Web Applications, WordPress Development, SEO & Search Visibility",
      },
      {
        property: "og:title",
        content: HOME_TITLE,
      },
      {
        property: "og:description",
        content: HOME_DESCRIPTION,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: HOME_URL },
      { property: "og:image", content: HOME_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Mizvanta Tech - Digital experiences, built with purpose." },
      { property: "og:site_name", content: "Mizvanta Tech" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: HOME_TITLE },
      {
        name: "twitter:description",
        content: HOME_DESCRIPTION,
      },
      { name: "twitter:url", content: HOME_URL },
      { name: "twitter:image", content: HOME_IMAGE },
    ],
    links: [{ rel: "canonical", href: HOME_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfessionalService",
              "@id": ORGANIZATION_ID,
              name: "Mizvanta Tech",
              url: `${SITE_URL}/`,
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
              logo: {
                "@type": "ImageObject",
                url: absoluteUrl("/brand/logo.png"),
                width: "512",
                height: "512",
              },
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
              "@id": WEBSITE_ID,
              name: "Mizvanta Tech",
              url: `${SITE_URL}/`,
              publisher: {
                "@id": ORGANIZATION_ID,
              },
            },
          ],
        }),
      },
    ],
  }),
});
