// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { FilterableList } from "@/components/FilterableList";

afterEach(() => cleanup());

const items = ["Clavier", "Souris", "Écran", "Casque"];

describe("FilterableList (useDeferredValue + memo)", () => {
  it("affiche tous les éléments sans filtre", () => {
    render(<FilterableList items={items} />);
    expect(screen.getByText("4 résultat(s)")).toBeTruthy();
  });

  it("filtre la liste, avec un léger retard possible grâce à useDeferredValue", async () => {
    render(<FilterableList items={items} />);

    fireEvent.change(screen.getByLabelText("Filtrer"), { target: { value: "cl" } });

    await waitFor(() => expect(screen.getByText("1 résultat(s)")).toBeTruthy());
    expect(screen.getByText("Clavier")).toBeTruthy();
    expect(screen.queryByText("Souris")).toBeNull();
  });
});
