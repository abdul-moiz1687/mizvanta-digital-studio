import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { MizvantaHomePage } from "@/components/mizvanta/HomePage";

vi.mock("@/components/mizvanta/StudioScrollSection", () => ({
  default: () => <div />,
}));

describe("Mizvanta mobile navigation", () => {
  it("toggles the menu and closes it with Escape", () => {
    render(<MizvantaHomePage />);

    const toggle = screen.getByRole("button", { name: "Open navigation menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveAttribute("aria-controls", "mobile-navigation");

    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByRole("navigation", { name: "Main navigation" })).toHaveClass(
      "site-nav--open",
    );

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.getByRole("navigation", { name: "Main navigation" })).not.toHaveClass(
      "site-nav--open",
    );
  });

  it("closes after selecting a navigation link or the project CTA", () => {
    render(<MizvantaHomePage />);

    fireEvent.click(screen.getByRole("button", { name: "Open navigation menu" }));
    fireEvent.click(screen.getByRole("link", { name: "Work" }));
    expect(screen.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );

    fireEvent.click(screen.getByRole("button", { name: "Open navigation menu" }));
    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    navigation.addEventListener("click", (event) => event.preventDefault(), { once: true });
    fireEvent.click(within(navigation).getByRole("link", { name: /Start a project/ }));
    expect(screen.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
