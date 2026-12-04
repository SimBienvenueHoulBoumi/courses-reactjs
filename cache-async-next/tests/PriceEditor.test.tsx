// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PriceEditor } from "@/components/PriceEditor";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("PriceEditor (useOptimistic + useTransition)", () => {
  it("affiche la nouvelle valeur dès le clic, puis la confirme", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 200 })));
    render(<PriceEditor sku="OPT-1" initialPrice={10} />);

    fireEvent.change(screen.getByLabelText("Nouveau prix"), { target: { value: "25" } });
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer" }));

    await waitFor(() => expect(screen.getByText("25 €")).toBeTruthy());
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("revient à l'ancien prix si la sauvegarde échoue", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 500 })));
    render(<PriceEditor sku="OPT-2" initialPrice={10} />);

    fireEvent.change(screen.getByLabelText("Nouveau prix"), { target: { value: "25" } });
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer" }));

    await waitFor(() => expect(screen.getByRole("alert")).toBeTruthy());
    expect(screen.getByText("10 €")).toBeTruthy();
  });
});
