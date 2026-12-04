import { TtlCache } from "./ttlCache";

/**
 * Service de prix. Le « fournisseur » est simulé : il est lent et on compte ses appels,
 * pour montrer ce que le cache évite.
 */
const cache = new TtlCache<number>(60_000);
const supplierPrices = new Map<string, number>();
let supplierCalls = 0;

async function fetchFromSupplier(sku: string): Promise<number> {
  supplierCalls++;
  await new Promise((resolve) => setTimeout(resolve, 50)); // latence simulée
  return supplierPrices.get(sku) ?? 10 + sku.length;
}

/** Lit le prix : le fournisseur n'est appelé qu'en cas d'absence ou d'expiration dans le cache. */
export async function getPrice(sku: string): Promise<number> {
  const cached = cache.get(sku);
  if (cached !== undefined) return cached;
  const price = await fetchFromSupplier(sku);
  cache.set(sku, price);
  return price;
}

/**
 * Modifie le prix et invalide le cache : sans cela, les lecteurs verraient l'ancienne valeur
 * pendant toute la durée de vie de l'entrée.
 */
export function setPrice(sku: string, price: number): void {
  if (price < 0) throw new Error("Le prix ne peut pas être négatif");
  supplierPrices.set(sku, price);
  cache.delete(sku);
}

export function supplierCallCount(): number {
  return supplierCalls;
}
