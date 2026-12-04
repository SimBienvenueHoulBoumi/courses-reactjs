import { prisma } from "./db";

export type BookView = { id: number; title: string; authorName: string };

export async function createAuthor(name: string) {
  if (!name.trim()) throw new Error("Le nom de l'auteur est obligatoire");
  return prisma.author.create({ data: { name } });
}

export async function createBook(title: string, authorId: number): Promise<BookView> {
  if (!title.trim()) throw new Error("Le titre est obligatoire");
  const author = await prisma.author.findUnique({ where: { id: authorId } });
  if (!author) throw new Error(`Auteur introuvable : ${authorId}`);
  const book = await prisma.book.create({
    data: { title, authorId },
    include: { author: true },
  });
  return { id: book.id, title: book.title, authorName: book.author.name };
}

/**
 * Pagination par décalage. Une seule requête pour les livres ET leurs auteurs (include),
 * donc pas de problème N+1 : on ne fait jamais une requête par livre.
 */
export async function listBooks(page: number, size: number) {
  const safeSize = Math.min(Math.max(size, 1), 50);
  const safePage = Math.max(page, 0);
  const [total, books] = await prisma.$transaction([
    prisma.book.count(),
    prisma.book.findMany({
      orderBy: { title: "asc" },
      skip: safePage * safeSize,
      take: safeSize,
      include: { author: true },
    }),
  ]);
  return {
    totalElements: total,
    page: safePage,
    size: safeSize,
    content: books.map<BookView>((b) => ({ id: b.id, title: b.title, authorName: b.author.name })),
  };
}
