import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import CTASection from "@/components/sections/CTASection";

describe("CTASection", () => {
  it("renders the section anchor used by the navbar", () => {
    const { container } = render(<CTASection />);

    expect(container.querySelector("section#daftar")).not.toBeNull();
  });

  it("points the registration CTA at the signup mailbox", () => {
    render(<CTASection />);

    expect(screen.getByRole("link", { name: /Daftar Sekarang/ })).toHaveAttribute(
      "href",
      "mailto:daftar@Mahreenindonesia.dev",
    );
  });

  it("opens the GitHub link safely in a new tab", () => {
    render(<CTASection />);
    const github = screen.getByRole("link", { name: /Lihat GitHub/ });

    expect(github).toHaveAttribute("href", "https://github.com");
    expect(github).toHaveAttribute("target", "_blank");
    expect(github).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("states the registration deadline", () => {
    render(<CTASection />);

    expect(screen.getByText("31 Juli 2026")).toBeInTheDocument();
  });
});
