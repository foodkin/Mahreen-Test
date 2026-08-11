import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import StatsSection from "@/components/sections/StatsSection";
import { STATS } from "@/lib/data";

describe("StatsSection", () => {
  it("renders every stat value with its label", () => {
    render(<StatsSection />);

    for (const stat of STATS) {
      expect(screen.getByText(stat.value)).toBeInTheDocument();
      expect(screen.getByText(stat.label)).toBeInTheDocument();
    }
  });
});
