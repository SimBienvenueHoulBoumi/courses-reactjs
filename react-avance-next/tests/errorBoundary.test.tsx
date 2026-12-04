// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import BrokenError from "@/app/broken/error";

afterEach(() => cleanup());

describe("error.tsx", () => {
  it("affiche un message générique et relance le rendu avec reset()", () => {
    const reset = vi.fn();
    render(<BrokenError error={new Error("détail interne")} reset={reset} />);

    expect(screen.getByRole("alert").textContent).toContain("Quelque chose");
    // Le message technique ne doit pas être affiché à l'utilisateur.
    expect(screen.queryByText("détail interne")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Réessayer" }));
    expect(reset).toHaveBeenCalledTimes(1);
  });
});
