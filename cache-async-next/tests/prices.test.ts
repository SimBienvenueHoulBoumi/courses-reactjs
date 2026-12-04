import { describe, expect, it } from "vitest";
import { getPrice, setPrice, supplierCallCount } from "@/lib/prices";

describe("cache des prix", () => {
  it("n'appelle le fournisseur qu'une seule fois pour deux lectures", async () => {
    const before = supplierCallCount();

    const first = await getPrice("CACHE-A");
    const second = await getPrice("CACHE-A");

    expect(second).toBe(first);
    expect(supplierCallCount() - before).toBe(1);
  });

  it("setPrice invalide le cache : la lecture suivante voit le nouveau prix", async () => {
    await getPrice("INV-B");

    setPrice("INV-B", 99);

    expect(await getPrice("INV-B")).toBe(99);
  });

  it("refuse un prix négatif", () => {
    expect(() => setPrice("NEG-C", -5)).toThrow("négatif");
  });
});
