// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { SearchBox } from "@/components/SearchBox";

afterEach(() => cleanup());

describe("SearchBox (useRef)", () => {
  it("donne le focus au champ au montage", () => {
    render(<SearchBox value="" onChange={() => {}} />);
    expect(document.activeElement).toBe(screen.getByLabelText("Filtrer"));
  });

  it("efface la valeur et rend le focus au champ", () => {
    const onChange = vi.fn();
    render(<SearchBox value="abc" onChange={onChange} />);

    fireEvent.click(screen.getByRole("button", { name: "Effacer" }));

    expect(onChange).toHaveBeenCalledWith("");
    expect(document.activeElement).toBe(screen.getByLabelText("Filtrer"));
  });
});
