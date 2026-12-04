// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { act, cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { useStockCounter } from "@/hooks/useStockCounter";
import { StockCounter } from "@/app/products/StockCounter";

afterEach(() => cleanup());

describe("useStockCounter (hook seul)", () => {
  it("démarre à la valeur initiale et ne descend pas sous le minimum", () => {
    const { result } = renderHook(() => useStockCounter(1, 0));

    act(() => result.current.decrement());
    act(() => result.current.decrement());

    expect(result.current.count).toBe(0);
  });

  it("incrémente", () => {
    const { result } = renderHook(() => useStockCounter(0));
    act(() => result.current.increment());
    expect(result.current.count).toBe(1);
  });
});

describe("StockCounter (composant + effet)", () => {
  it("met à jour l'affichage et le titre de l'onglet", () => {
    render(<StockCounter name="Clavier" initialStock={2} />);

    fireEvent.click(screen.getByRole("button", { name: "Ajouter 1 à Clavier" }));

    expect(screen.getByText("3")).toBeTruthy();
    expect(document.title).toBe("Clavier : 3 en stock");
  });
});
