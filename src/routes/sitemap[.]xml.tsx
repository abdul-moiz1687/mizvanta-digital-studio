import { createFileRoute } from "@tanstack/react-router";
import { sitemapXML } from "@/lib/sitemap";

const BASE_URL = "https://mizvanta-digital-studio.lovable.app";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const xml = sitemapXML(BASE_URL, [{ path: "/" }]);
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
