import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProgramModal from "@/components/global/ProgramModal";
import { PROGRAMS } from "@/lib/data";

const program = PROGRAMS[0];

describe("ProgramModal", () => {
  it("renders nothing when no program is selected", () => {
    const { container } = render(<ProgramModal program={null} onClose={vi.fn()} />);

    expect(container).toBeEmptyDOMElement();
    expect(document.body.style.overflow).toBe("");
  });

  it("renders the selected program details", () => {
    render(<ProgramModal program={program} onClose={vi.fn()} />);

    expect(screen.getByRole("heading", { level: 2, name: program.title })).toBeInTheDocument();
    expect(screen.getByText(program.tag)).toBeInTheDocument();
    expect(screen.getByText(program.detail.about)).toBeInTheDocument();
    expect(screen.getByText(program.detail.duration)).toBeInTheDocument();
    expect(screen.getByText(program.detail.level)).toBeInTheDocument();
    expect(screen.getByText(program.detail.mentors)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: program.title })).toHaveAttribute("src", program.img);

    for (const topic of program.detail.topics) {
      expect(screen.getByText(topic)).toBeInTheDocument();
    }
    for (const outcome of program.detail.outcomes) {
      expect(screen.getByText(outcome)).toBeInTheDocument();
    }
  });

  it("locks body scroll while open and restores it on unmount", () => {
    const { unmount } = render(<ProgramModal program={program} onClose={vi.fn()} />);
    expect(document.body.style.overflow).toBe("hidden");

    unmount();
    expect(document.body.style.overflow).toBe("");
  });

  it("releases body scroll when the program is cleared", () => {
    const { rerender } = render(<ProgramModal program={program} onClose={vi.fn()} />);
    expect(document.body.style.overflow).toBe("hidden");

    rerender(<ProgramModal program={null} onClose={vi.fn()} />);
    expect(document.body.style.overflow).toBe("");
  });

  it("calls onClose from the close button", async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<ProgramModal program={program} onClose={onClose} />);

    await user.click(screen.getByRole("button", { name: "Tutup" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose from the register CTA", async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<ProgramModal program={program} onClose={onClose} />);

    const cta = screen.getByRole("link", { name: /Daftar Program Ini/ });
    expect(cta).toHaveAttribute("href", "#daftar");
    await user.click(cta);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when Escape is pressed", async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<ProgramModal program={program} onClose={onClose} />);

    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("ignores other keys", async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<ProgramModal program={program} onClose={onClose} />);

    await user.keyboard("{Enter}a ");
    expect(onClose).not.toHaveBeenCalled();
  });

  it("stops listening for Escape after unmount", async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    const { unmount } = render(<ProgramModal program={program} onClose={onClose} />);

    unmount();
    await user.keyboard("{Escape}");
    expect(onClose).not.toHaveBeenCalled();
  });
});
