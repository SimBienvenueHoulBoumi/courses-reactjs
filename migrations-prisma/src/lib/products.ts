import { prisma } from "./db";

/** Crée un produit. Les règles métier sont vérifiées ici, pas seulement dans l'interface. */
export async function createProduct(name: string, price: number) {
  if (!name.trim()) throw new Error("Le nom est obligatoire");
  if (price < 0) throw new Error("Le prix ne peut pas être négatif");
  return prisma.product.create({ data: { name, price } });
}

export function listProducts() {
  return prisma.product.findMany({ orderBy: { name: "asc" } });
}

/**
 * Incrément atomique : Prisma produit « SET stock = stock + n » en une seule requête SQL.
 * Lire la valeur, l'ajouter, puis l'écrire ferait perdre des mises à jour en cas de
 * demandes simultanées.
 */
export async function restock(id: number, amount: number) {
  if (amount <= 0) throw new Error("La quantité doit être positive");
  return prisma.product.update({ where: { id }, data: { stock: { increment: amount } } });
}
