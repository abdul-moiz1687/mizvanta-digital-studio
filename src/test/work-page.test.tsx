import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MizvantaWorkPage } from "@/components/mizvanta/WorkPage";
import { workProjects } from "@/lib/work-projects";
import { routeTree } from "@/routeTree.gen";

describe("Work page", () => {
  it("registers the dedicated /work route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/work");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(matches.at(-1)?.fullPath).toBe("/work");
  });

  it("presents only the five selected projects with their own preview and live link", () => {
    render(<MizvantaWorkPage />);

    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(5);
    expect(workProjects).toHaveLength(5);

    articles.forEach((article, index) => {
      const project = workProjects[index]!;

      expect(
        within(article).getByRole("heading", { level: 3, name: project.name }),
      ).toBeInTheDocument();
      expect(within(article).getByRole("img")).toHaveAttribute("src", project.imagePng);
      expect(
        within(article).getByRole("link", { name: `Open ${project.name} live site` }),
      ).toHaveAttribute("href", project.href);
      expect(within(article).getByRole("link", { name: /Visit the live project/ })).toHaveAttribute(
        "href",
        project.href,
      );
    });

    const previewSources = screen.getAllByRole("img").map((image) => image.getAttribute("src"));
    expect(new Set(previewSources).size).toBe(5);
  });

  it("closes with a call to action that directs visitors to the contact page", () => {
    render(<MizvantaWorkPage />);

    const startLinks = screen.getAllByRole("link", { name: /Start a project/ });
    expect(startLinks.length).toBeGreaterThan(0);
    startLinks.forEach((link) => expect(link).toHaveAttribute("href", "/contact"));
  });
});
