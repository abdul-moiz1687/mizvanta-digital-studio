import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { projectInquiryHref, projectInquiryHrefFor } from "@/lib/project-inquiry";
import { routeTree } from "@/routeTree.gen";
import { SiteFooter, SiteHeader } from "@/components/mizvanta/SiteChrome";

describe("About route and navigation", () => {
  it("registers the dedicated Services route for the shared navigation", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/services");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(matches.at(-1)?.fullPath).toBe("/services");
  });

  it("matches /about and links homepage sections from the shared navigation", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/about");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(matches.at(-1)?.fullPath).toBe("/about");

    render(<SiteHeader isHome={false} />);
    const navigation = within(screen.getByRole("navigation", { name: "Main navigation" }));

    expect(navigation.getByRole("link", { name: "Work" })).toHaveAttribute("href", "/#work");
    expect(navigation.getByRole("link", { name: "Services" })).toHaveAttribute("href", "/services");
    expect(navigation.getByRole("link", { name: "About" })).toHaveAttribute("href", "/about");
    expect(navigation.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
    expect(navigation.getByRole("link", { name: /Start a project/ })).toHaveAttribute(
      "href",
      projectInquiryHref,
    );
    expect(projectInquiryHrefFor("Website design & development")).toBe(
      "/contact?service=Website+design+%26+development",
    );
    expect(projectInquiryHrefFor("E-commerce")).toBe("/contact?service=E-commerce");
    expect(projectInquiryHrefFor("Web application")).toBe("/contact?service=Web+application");
    expect(projectInquiryHrefFor("WordPress")).toBe("/contact?service=WordPress");
    expect(projectInquiryHrefFor("SEO")).toBe("/contact?service=SEO");

    render(<SiteFooter isHome={false} />);
    expect(screen.getByRole("contentinfo").querySelector('a[href="/contact"]')).toHaveTextContent(
      "Contact",
    );
  });
});
