import { describe, expect, it } from "vitest";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navbar from "@/components/global/Navbar";

const scrollTo = (y: number) => {
  act(() => {
    window.scrollY = y;
    window.dispatchEvent(new Event("scroll"));
  });
};

describe("Navbar", () => {
  it("renders the brand and the desktop navigation links", () => {
    render(<Navbar />);

    expect(screen.getByText("Mahreen Indonesia")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Program" })).toHaveAttribute("href", "#program");
    expect(screen.getByRole("link", { name: "Kenapa Kami" })).toHaveAttribute("href", "#kenapa");
    expect(screen.getByRole("link", { name: "Gabung" })).toHaveAttribute("href", "#daftar");
    expect(screen.getByRole("link", { name: /Join Now/ })).toHaveAttribute("href", "#daftar");
  });

  it("keeps the mobile menu closed initially", () => {
    render(<Navbar />);

    expect(screen.queryByRole("link", { name: "Gabung Sekarang" })).not.toBeInTheDocument();
  });

  it("toggles the mobile menu open and closed", async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: "Toggle menu" });

    await user.click(toggle);
    expect(screen.getByRole("link", { name: "Gabung Sekarang" })).toBeInTheDocument();
    // Each nav link is now rendered twice: desktop and mobile.
    expect(screen.getAllByRole("link", { name: "Program" })).toHaveLength(2);

    await user.click(toggle);
    expect(screen.queryByRole("link", { name: "Gabung Sekarang" })).not.toBeInTheDocument();
  });

  it("closes the mobile menu when a link inside it is clicked", async () => {
    const user = userEvent.setup();
    const { container } = render(<Navbar />);
    await user.click(screen.getByRole("button", { name: "Toggle menu" }));

    const dropdown = container.querySelector<HTMLElement>("nav > div.md\\:hidden");
    expect(dropdown).not.toBeNull();
    await user.click(within(dropdown!).getByRole("link", { name: "Program" }));

    expect(screen.queryByRole("link", { name: "Gabung Sekarang" })).not.toBeInTheDocument();
  });

  it("is transparent until the page is scrolled past the threshold", () => {
    const { container } = render(<Navbar />);
    const nav = container.querySelector("nav")!;
    expect(nav.className).toContain("bg-transparent");

    scrollTo(40);
    expect(nav.className).toContain("bg-transparent");

    scrollTo(41);
    expect(nav.className).toContain("bg-white/95");

    scrollTo(0);
    expect(nav.className).toContain("bg-transparent");
  });

  it("stops listening for scroll events after unmount", () => {
    const { container, unmount } = render(<Navbar />);
    const nav = container.querySelector("nav")!;

    unmount();
    scrollTo(500);

    expect(nav.className).toContain("bg-transparent");
  });
});
