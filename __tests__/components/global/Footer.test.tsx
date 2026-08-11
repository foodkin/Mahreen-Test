import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "@/components/global/Footer";

describe("Footer", () => {
  it("renders the brand, social links and copyright", () => {
    render(<Footer />);

    expect(screen.getByText("Mahreen Indonesia")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Email" })).toBeInTheDocument();
    expect(screen.getByText(/© 2026 Mahreen Indonesia/)).toBeInTheDocument();
  });

  it("renders inside a footer landmark", () => {
    render(<Footer />);

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});
