import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import WhySection from "@/components/sections/WhySection";
import { CARD_IMG_1, WHY_ITEMS } from "@/lib/data";

describe("WhySection", () => {
  it("renders the heading and the section anchor used by the navbar", () => {
    const { container } = render(<WhySection />);

    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
    expect(container.querySelector("section#kenapa")).not.toBeNull();
  });

  it("renders every reason with its description", () => {
    render(<WhySection />);

    for (const item of WHY_ITEMS) {
      expect(screen.getByText(item.title)).toBeInTheDocument();
      expect(screen.getByText(item.desc)).toBeInTheDocument();
    }
  });

  it("renders the testimonial card for both the desktop and mobile layouts", () => {
    render(<WhySection />);

    const images = screen.getAllByRole("img", { name: "Developer Indonesia berkarya" });
    expect(images).toHaveLength(2);
    for (const image of images) {
      expect(image).toHaveAttribute("src", CARD_IMG_1);
    }
    expect(screen.getAllByText(/App-ku sekarang dipakai 5.000 petani/)).toHaveLength(2);
  });
});
