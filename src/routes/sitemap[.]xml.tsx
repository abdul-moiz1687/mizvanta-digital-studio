import { createFileRoute } from "@tanstack/react-router";
import { getRouter } from "@/router";
import { SITE_URL } from "@/lib/seo";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const paths = sitemapStaticPaths(getRouter());
        const xml = sitemapXML(
          SITE_URL,
          paths.map((path) => ({ path })),
        );
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
