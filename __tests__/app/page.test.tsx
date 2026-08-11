import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";
import { metadata } from "@/app/layout";

describe("Home", () => {
  it("renders the navbar, all sections and the footer", () => {
    const { container } = render(<Home />);

    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    for (const id of ["program", "kenapa", "daftar"]) {
      expect(container.querySelector(`section#${id}`)).not.toBeNull();
    }
  });
});

describe("layout metadata", () => {
  it("exposes a title and description", () => {
    expect(metadata.title).toBe("Mahreen Indonesia — Code untuk Bangsa");
    expect(metadata.description).toMatch(/Platform web developer Indonesia/);
  });
});
