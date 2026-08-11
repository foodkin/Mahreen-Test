import { describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProgramsSection from "@/components/sections/ProgramsSection";
import { PROGRAMS } from "@/lib/data";

describe("ProgramsSection", () => {
  it("renders a card per program with its image, tag and copy", () => {
    render(<ProgramsSection />);

    for (const program of PROGRAMS) {
      expect(screen.getByRole("heading", { level: 3, name: program.title })).toBeInTheDocument();
      expect(screen.getByText(program.desc)).toBeInTheDocument();
      expect(screen.getByText(program.tag)).toBeInTheDocument();
      expect(screen.getByRole("img", { name: program.title })).toHaveAttribute("src", program.img);
    }
    expect(screen.getAllByRole("button", { name: /Pelajari Lebih/ })).toHaveLength(PROGRAMS.length);
  });

  it("renders the section anchor used by the navbar", () => {
    const { container } = render(<ProgramsSection />);

    expect(container.querySelector("section#program")).not.toBeNull();
  });

  it("keeps the modal closed until a card is opened", () => {
    render(<ProgramsSection />);

    expect(screen.queryByRole("button", { name: "Tutup" })).not.toBeInTheDocument();
  });

  it("opens the modal for the clicked program", async () => {
    const user = userEvent.setup();
    render(<ProgramsSection />);

    await user.click(screen.getAllByRole("button", { name: /Pelajari Lebih/ })[1]);

    const selected = PROGRAMS[1];
    expect(screen.getByRole("heading", { level: 2, name: selected.title })).toBeInTheDocument();
    expect(screen.getByText(selected.detail.about)).toBeInTheDocument();
  });

  it("closes the modal again", async () => {
    const user = userEvent.setup();
    render(<ProgramsSection />);

    await user.click(screen.getAllByRole("button", { name: /Pelajari Lebih/ })[0]);
    await user.click(screen.getByRole("button", { name: "Tutup" }));

    // The modal unmounts after its exit animation.
    await waitFor(() =>
      expect(screen.queryByText(PROGRAMS[0].detail.about)).not.toBeInTheDocument(),
    );
  });
});
