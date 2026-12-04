import { beforeEach, describe, expect, it } from "vitest";
import { prisma } from "@/lib/db";
import { createAuthor, createBook, listBooks } from "@/lib/books";

// Chaque test repart d'une base vide : aucune donnée ne dépend de l'ordre d'exécution.
beforeEach(async () => {
  await prisma.book.deleteMany();
  await prisma.author.deleteMany();
});

describe("relation auteur -> livres", () => {
  it("crée un livre rattaché à son auteur", async () => {
    const author = await createAuthor("Hugo");
    const book = await createBook("Hernani", author.id);

    expect(book.authorName).toBe("Hugo");
  });

  it("refuse un auteur inexistant", async () => {
    await expect(createBook("Orphelin", 9999)).rejects.toThrow("Auteur introuvable");
  });

  it("supprimer l'auteur supprime ses livres (cascade)", async () => {
    const author = await createAuthor("Zola");
    await createBook("Germinal", author.id);

    await prisma.author.delete({ where: { id: author.id } });

    expect(await prisma.book.count()).toBe(0);
  });
});

describe("pagination", () => {
  it("renvoie la taille demandée et le total", async () => {
    const author = await createAuthor("Molière");
    for (const title of ["L'Avare", "Tartuffe", "Dom Juan"]) {
      await createBook(title, author.id);
    }

    const page = await listBooks(0, 2);

    expect(page.content).toHaveLength(2);
    expect(page.totalElements).toBe(3);
    expect(page.content[0].title).toBe("Dom Juan"); // tri alphabétique
  });

  it("borne la taille de page à 50", async () => {
    const page = await listBooks(0, 1000);
    expect(page.size).toBe(50);
  });
});
