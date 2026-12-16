import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { sitemapStaticPaths } from "@/lib/sitemap";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("includes the homepage, Work, About, Services and Contact pages in the sitemap route inventory", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(sitemapStaticPaths(router)).toEqual(["/", "/about", "/contact", "/services", "/work"]);
  });

  it("matches the dedicated Contact route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/contact").at(-1)?.fullPath).toBe("/contact");
  });
});
