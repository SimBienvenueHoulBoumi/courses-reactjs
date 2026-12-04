import { beforeEach, describe, expect, it } from "vitest";
import { prisma } from "@/lib/db";
import { createProduct, restock } from "@/lib/products";

// pretest (package.json) a rejoué toutes les migrations sur test.db avant ces tests.

beforeEach(async () => {
  await prisma.product.deleteMany();
});

describe("migrations", () => {
  it("la migration add_stock a créé la colonne stock avec la valeur par défaut 0", async () => {
    const columns = await prisma.$queryRawUnsafe<{ name: string; dflt_value: string | null }[]>(
      "PRAGMA table_info(Product)",
    );
    const stock = columns.find((c) => c.name === "stock");

    expect(stock).toBeDefined();
    expect(stock?.dflt_value).toBe("0");
  });

  it("un produit créé sans stock démarre à 0", async () => {
    const product = await createProduct("Clavier", 45);
    expect(product.stock).toBe(0);
  });
});

describe("restock", () => {
  it("ajoute la quantité au stock existant", async () => {
    const product = await createProduct("Souris", 20);
    await restock(product.id, 3);
    const updated = await restock(product.id, 2);

    expect(updated.stock).toBe(5);
  });

  it("refuse une quantité nulle ou négative", async () => {
    const product = await createProduct("Écran", 150);
    await expect(restock(product.id, 0)).rejects.toThrow("positive");
  });
});

describe("validation", () => {
  it("refuse un nom vide et un prix négatif", async () => {
    await expect(createProduct(" ", 10)).rejects.toThrow("obligatoire");
    await expect(createProduct("Casque", -1)).rejects.toThrow("négatif");
  });
});
