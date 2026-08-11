import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import HeroSection from "@/components/sections/HeroSection";
import { HERO_IMAGE } from "@/lib/data";

describe("HeroSection", () => {
  it("renders the headline and the primary calls to action", () => {
    render(<HeroSection />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Berkarya untuk");
    expect(screen.getByRole("link", { name: /Gabung Sekarang/ })).toHaveAttribute("href", "#daftar");
    expect(screen.getByRole("link", { name: "Lihat Program" })).toHaveAttribute("href", "#program");
  });

  it("uses the hero image as the section background", () => {
    const { container } = render(<HeroSection />);
    const background = container.querySelector<HTMLElement>("[style*='background-image']");

    expect(background?.style.backgroundImage).toContain(HERO_IMAGE);
  });

  it("renders the decorative code snippet line by line", () => {
    render(<HeroSection />);

    expect(screen.getByText("const Indonesia = {")).toBeInTheDocument();
    expect(screen.getByText(/misi: "berkarya untuk bangsa"/)).toBeInTheDocument();
    expect(screen.getByText("};")).toBeInTheDocument();
  });
});
